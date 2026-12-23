import { createServerFn } from "@tanstack/react-start";
import { getSql } from "@/lib/db";
import { QUESTIONS } from "./bank";
import type { CategoryId } from "./types";

const CATEGORIES = [
  "tech",
  "nature",
  "weather",
  "film",
  "celebs",
  "space",
  "science",
  "geo",
  "sports",
  "history",
] as const;

const LOW_BANK = 100;
const BATCH = 4;

type Difficulty = "easy" | "medium" | "hard";

function isCategory(value: string): value is CategoryId {
  return (CATEGORIES as readonly string[]).includes(value);
}

function isDifficulty(value: string): value is Difficulty {
  return value === "easy" || value === "medium" || value === "hard";
}

async function seedIfEmpty() {
  const sql = await getSql();
  const existing = await sql<{ n: number }>`select count(*)::int as n from quiz_questions`;
  if ((existing[0]?.n ?? 0) > 0) return;
  for (const item of QUESTIONS) {
    const difficulty: Difficulty = item.difficulty === "big" ? "hard" : "easy";
    await sql`
      insert into quiz_questions (
        id, prompt, category, difficulty,
        choice_a, choice_b, choice_c, choice_d,
        correct_index, explanation, active
      ) values (
        ${item.id}, ${item.prompt}, ${item.category}, ${difficulty},
        ${item.choices[0]}, ${item.choices[1]}, ${item.choices[2]}, ${item.choices[3]},
        ${item.answer}, ${item.explain}, true
      )
      on conflict (id) do nothing
    `;
  }
}

export const drawQuizQuestion = createServerFn({ method: "POST" })
  .validator((input: { category: string; difficulty: string; playerKey: string }) => {
    if (!isCategory(input.category) || !isDifficulty(input.difficulty)) {
      throw new Error("Unknown category or difficulty");
    }
    const playerKey = input.playerKey.slice(0, 64);
    if (!playerKey) throw new Error("Missing player");
    return { category: input.category, difficulty: input.difficulty, playerKey };
  })
  .handler(async ({ data }) => {
    await seedIfEmpty();
    const sql = await getSql();
    const rows = await sql<{
      id: string;
      prompt: string;
      choice_a: string;
      choice_b: string;
      choice_c: string;
      choice_d: string;
    }>`
      select id, prompt, choice_a, choice_b, choice_c, choice_d
      from quiz_questions
      where category = ${data.category}
        and difficulty = ${data.difficulty}
        and active = true
        and id not in (
          select question_id from quiz_seen where player_key = ${data.playerKey}
        )
      order by random()
      limit 1
    `;
    const row =
      rows[0] ??
      (
        await sql<{
          id: string;
          prompt: string;
          choice_a: string;
          choice_b: string;
          choice_c: string;
          choice_d: string;
        }>`
          select id, prompt, choice_a, choice_b, choice_c, choice_d
          from quiz_questions
          where category = ${data.category} and active = true
          order by random()
          limit 1
        `
      )[0];
    if (!row) return { ok: false as const, error: "No questions stored yet" };

    const order = [0, 1, 2, 3].sort(() => Math.random() - 0.5);
    const raw = [row.choice_a, row.choice_b, row.choice_c, row.choice_d];
    const choices = order.map((index) => raw[index]!);
    const drawId = crypto.randomUUID();
    await sql`
      insert into quiz_draws (id, question_id, order_json)
      values (${drawId}, ${row.id}, ${JSON.stringify(order)})
    `;
    await sql`
      insert into quiz_seen (player_key, question_id)
      values (${data.playerKey}, ${row.id})
      on conflict (player_key, question_id) do update set seen_at = now()
    `;
    return { ok: true as const, drawId, prompt: row.prompt, choices };
  });

export const gradeQuizAnswer = createServerFn({ method: "POST" })
  .validator((input: { drawId: string; choice: number }) => {
    if (!input.drawId || input.choice < 0 || input.choice > 3) throw new Error("Bad answer");
    return input;
  })
  .handler(async ({ data }) => {
    const sql = await getSql();
    const draws = await sql<{ question_id: string; order_json: string }>`
      select question_id, order_json from quiz_draws where id = ${data.drawId}
    `;
    const draw = draws[0];
    if (!draw) return { ok: false as const, error: "That question expired" };
    const order = JSON.parse(draw.order_json) as number[];
    const original = order[data.choice];
    const questions = await sql<{
      correct_index: number;
      explanation: string;
      choice_a: string;
      choice_b: string;
      choice_c: string;
      choice_d: string;
    }>`
      select correct_index, explanation, choice_a, choice_b, choice_c, choice_d
      from quiz_questions where id = ${draw.question_id}
    `;
    const question = questions[0];
    if (!question || original === undefined) return { ok: false as const, error: "Missing question" };
    const choices = [question.choice_a, question.choice_b, question.choice_c, question.choice_d];
    const correct = original === question.correct_index;
    return {
      ok: true as const,
      correct,
      explanation: question.explanation,
      correctChoice: choices[question.correct_index] ?? "",
    };
  });

export const quizBankStats = createServerFn({ method: "GET" }).handler(async () => {
  await seedIfEmpty();
  const sql = await getSql();
  const totals = await sql<{ n: number; active: number }>`
    select count(*)::int as n, count(*) filter (where active)::int as active from quiz_questions
  `;
  const byCategory = await sql<{ category: string; difficulty: string; n: number }>`
    select category, difficulty, count(*)::int as n
    from quiz_questions
    where active = true
    group by category, difficulty
    order by category, difficulty
  `;
  const jobs = await sql<{ id: number; status: string; detail: string; created_at: string }>`
    select id, status, detail, created_at::text as created_at
    from quiz_jobs
    order by id desc
    limit 8
  `;
  return {
    total: totals[0]?.n ?? 0,
    active: totals[0]?.active ?? 0,
    byCategory,
    jobs,
    lowBank: LOW_BANK,
  };
});

export const setQuestionActive = createServerFn({ method: "POST" })
  .validator((input: { id: string; active: boolean }) => input)
  .handler(async ({ data }) => {
    const sql = await getSql();
    await sql`update quiz_questions set active = ${data.active} where id = ${data.id}`;
    return { ok: true as const };
  });

export const listQuestions = createServerFn({ method: "GET" }).handler(async () => {
  await seedIfEmpty();
  const sql = await getSql();
  return sql<{
    id: string;
    prompt: string;
    category: string;
    difficulty: string;
    active: boolean;
  }>`
    select id, prompt, category, difficulty, active
    from quiz_questions
    order by created_at desc
    limit 40
  `;
});

async function generateBatch(category: CategoryId, difficulty: Difficulty) {
  const apiKey = process.env.XAI_API_KEY;
  if (!apiKey) return { saved: 0, error: "AI is not available" };
  const sql = await getSql();
  const lock = await sql<{ id: number }>`
    insert into quiz_jobs (status, detail)
    select 'running', ${`${category}/${difficulty}`}
    where not exists (
      select 1 from quiz_jobs
      where status = 'running' or created_at > now() - interval '20 minutes'
    )
    returning id
  `;
  if (!lock[0]) return { saved: 0, error: "A generation job is already running or just finished" };

  const jobId = lock[0].id;
  try {
    const res = await fetch("https://api.x.ai/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        model: "grok-4.5",
        temperature: 0.7,
        max_tokens: 1800,
        messages: [
          {
            role: "user",
            content:
              `Write ${BATCH} original age-appropriate multiple-choice quiz questions about ${category} at ${difficulty} difficulty. ` +
              `Reply with JSON only: {"questions":[{"prompt":"","choices":["","","",""],"answer":0,"explain":""}]}. ` +
              `answer is the index of the single correct choice. No trick duplicates.`,
          },
        ],
      }),
    });
    if (!res.ok) throw new Error(`AI error ${res.status}`);
    const body = (await res.json()) as { choices?: { message?: { content?: string } }[] };
    const text = body.choices?.[0]?.message?.content ?? "";
    const jsonStart = text.indexOf("{");
    const jsonEnd = text.lastIndexOf("}");
    const parsed = JSON.parse(text.slice(jsonStart, jsonEnd + 1)) as {
      questions?: { prompt?: string; choices?: string[]; answer?: number; explain?: string }[];
    };
    let saved = 0;
    for (const item of parsed.questions ?? []) {
      const choices = item.choices ?? [];
      const answer = item.answer;
      if (!item.prompt || choices.length !== 4 || new Set(choices).size !== 4) continue;
      if (answer !== 0 && answer !== 1 && answer !== 2 && answer !== 3) continue;
      if (!item.explain) continue;
      const id = `ai-${crypto.randomUUID()}`;
      const inserted = await sql<{ id: string }>`
        insert into quiz_questions (
          id, prompt, category, difficulty,
          choice_a, choice_b, choice_c, choice_d,
          correct_index, explanation, active
        )
        select ${id}, ${item.prompt}, ${category}, ${difficulty},
          ${choices[0]}, ${choices[1]}, ${choices[2]}, ${choices[3]},
          ${answer}, ${item.explain}, true
        where not exists (
          select 1 from quiz_questions
          where category = ${category} and lower(prompt) = lower(${item.prompt})
        )
        returning id
      `;
      if (inserted[0]) saved += 1;
    }
    await sql`update quiz_jobs set status = 'done', detail = ${`saved ${saved}`} where id = ${jobId}`;
    return { saved, error: "" };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Generation failed";
    await sql`update quiz_jobs set status = 'failed', detail = ${message} where id = ${jobId}`;
    return { saved: 0, error: message };
  }
}

export const replenishQuizBank = createServerFn({ method: "POST" })
  .validator((input: { category?: string; difficulty?: string }) => input ?? {})
  .handler(async ({ data }) => {
    await seedIfEmpty();
    const sql = await getSql();
    const category = data.category && isCategory(data.category) ? data.category : "weather";
    const difficulty = data.difficulty && isDifficulty(data.difficulty) ? data.difficulty : "medium";
    const count = await sql<{ n: number }>`
      select count(*)::int as n from quiz_questions
      where category = ${category} and difficulty = ${difficulty} and active = true
    `;
    if ((count[0]?.n ?? 0) >= LOW_BANK) {
      return { ok: true as const, saved: 0, note: "Bank is already full enough" };
    }
    const result = await generateBatch(category, difficulty);
    return { ok: !result.error, saved: result.saved, note: result.error };
  });

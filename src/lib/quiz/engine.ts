import { QUESTIONS } from "./bank";
import type { CategoryId, Difficulty, Question } from "./types";

const BEST_KEY = "areas-sky-plans-quiz-best-v1";

export function readBestScore(): number {
  if (typeof localStorage === "undefined") return 0;
  const raw = localStorage.getItem(BEST_KEY);
  const n = raw ? Number(raw) : 0;
  return Number.isFinite(n) && n > 0 ? n : 0;
}

export function writeBestScore(score: number): number {
  const prev = readBestScore();
  const next = Math.max(prev, score);
  localStorage.setItem(BEST_KEY, String(next));
  return next;
}

export function shuffle<T>(items: T[]): T[] {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i]!;
    copy[i] = copy[j]!;
    copy[j] = tmp;
  }
  return copy;
}

export type Presented = {
  question: Question;
  choices: string[];
  correctIndex: number;
};

export function drawQuestion(
  category: CategoryId,
  difficulty: Difficulty,
  used: Set<string>,
): Presented {
  let pool = QUESTIONS.filter(
    (item) => item.category === category && item.difficulty === difficulty && !used.has(item.id),
  );
  if (pool.length === 0) {
    for (const item of QUESTIONS) {
      if (item.category === category && item.difficulty === difficulty) used.delete(item.id);
    }
    pool = QUESTIONS.filter(
      (item) => item.category === category && item.difficulty === difficulty,
    );
  }
  const question = pool[Math.floor(Math.random() * pool.length)]!;
  used.add(question.id);
  const order = shuffle([0, 1, 2, 3]);
  return {
    question,
    choices: order.map((index) => question.choices[index]!),
    correctIndex: order.indexOf(question.answer),
  };
}

export const REGULAR_COUNT = 7;
export const BIG_COUNT = 5;
export const REGULAR_POINTS = 1;
export const BIG_POINTS = 2;

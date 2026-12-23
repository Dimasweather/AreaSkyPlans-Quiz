import { useEffect, useMemo, useState } from "react";
import {
  Atom,
  Camera,
  CloudSun,
  Cpu,
  Flag,
  Globe2,
  Leaf,
  Orbit,
  Star,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import { CATEGORIES } from "@/lib/quiz/categories";
import {
  BIG_COUNT,
  BIG_POINTS,
  readBestScore,
  REGULAR_COUNT,
  REGULAR_POINTS,
  writeBestScore,
  type Presented,
} from "@/lib/quiz/engine";
import { drawQuizQuestion, gradeQuizAnswer } from "@/lib/quiz/server";
import type { CategoryId } from "@/lib/quiz/types";

type Phase = "welcome" | "pick" | "play" | "results" | "final";
type Round = "regular" | "big";

const ICONS: Record<CategoryId, LucideIcon> = {
  tech: Cpu,
  nature: Leaf,
  weather: CloudSun,
  film: Camera,
  celebs: Star,
  space: Orbit,
  science: Atom,
  geo: Globe2,
  sports: Trophy,
  history: Flag,
};

const LETTERS = ["A", "B", "C", "D"];

export function QuizApp() {
  const [phase, setPhase] = useState<Phase>("welcome");
  const [category, setCategory] = useState<CategoryId | null>(null);
  const [bigCategory, setBigCategory] = useState<CategoryId | null>(null);
  const [round, setRound] = useState<Round>("regular");
  const [index, setIndex] = useState(0);
  const [cycle, setCycle] = useState(1);
  const [presented, setPresented] = useState<Presented | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [cycleScore, setCycleScore] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [best, setBest] = useState(0);
  const [used] = useState(() => new Set<string>());
  const [drawId, setDrawId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ correct: boolean; explanation: string; correctChoice: string } | null>(
    null,
  );
  const [loading, setLoading] = useState(false);
  const [questionError, setQuestionError] = useState<string | null>(null);

  useEffect(() => {
    setBest(readBestScore());
  }, []);

  const totalInRound = round === "regular" ? REGULAR_COUNT : BIG_COUNT;
  const pointsEach = round === "regular" ? REGULAR_POINTS : BIG_POINTS;
  const activeCategory = round === "regular" ? category : bigCategory;
  const categoryName = useMemo(
    () => CATEGORIES.find((item) => item.id === activeCategory)?.name ?? "",
    [activeCategory],
  );

  function remember(nextScore: number) {
    setBest(writeBestScore(nextScore));
  }

  async function beginRound(kind: Round, cat: CategoryId, nextIndex = 0) {
    setRound(kind);
    setIndex(nextIndex);
    setPicked(null);
    setFeedback(null);
    setQuestionError(null);
    setPresented(null);
    setDrawId(null);
    setPhase("play");
    setLoading(true);
    try {
      const result = await drawQuizQuestion({
        data: {
          category: cat,
          difficulty: kind === "big" ? "hard" : "easy",
        },
      });
      if (!result.ok) throw new Error(result.error);
      setDrawId(result.drawId);
      setPresented({
        question: {
          id: result.drawId,
          category: cat,
          difficulty: kind,
          prompt: result.prompt,
          choices: [result.choices[0], result.choices[1], result.choices[2], result.choices[3]],
          answer: 0,
          explain: "",
        },
        choices: result.choices,
        correctIndex: -1,
      });
    } catch {
      setDrawId(null);
      setPresented(null);
      setQuestionError("We couldn't load a verified question. Please try again.");
    }
    setLoading(false);
  }

  function startGame() {
    if (!category) return;
    setScore(0);
    setCycleScore(0);
    setAnswered(0);
    setCorrect(0);
    setCycle(1);
    setBigCategory(null);
    used.clear();
    void beginRound("regular", category, 0);
  }

  async function chooseAnswer(choice: number) {
    if (!presented || !drawId || picked !== null || loading) return;
    setPicked(choice);
    let hit = false;
    setLoading(true);
    try {
      const graded = await gradeQuizAnswer({ data: { drawId, choice } });
      if (!graded.ok) throw new Error("Answer verification failed");
      hit = graded.correct;
      setFeedback({ correct: graded.correct, explanation: graded.explanation, correctChoice: graded.correctChoice });
    } catch {
      hit = false;
      setFeedback({ correct: false, explanation: "We couldn't verify this answer with the server. No points were awarded.", correctChoice: "" });
    } finally {
      setLoading(false);
    }
    const gained = hit ? pointsEach : 0;
    const nextScore = score + gained;
    setScore(nextScore);
    setCycleScore((value) => value + gained);
    setAnswered((value) => value + 1);
    if (hit) setCorrect((value) => value + 1);
    remember(nextScore);
  }

  function advance() {
    if (!presented || picked === null || !category) return;
    const next = index + 1;
    if (round === "regular") {
      if (next < REGULAR_COUNT) {
        beginRound("regular", category, next);
        return;
      }
      setBigCategory(null);
      setPresented(null);
      setPicked(null);
      setFeedback(null);
      setPhase("pick");
      setRound("big");
      return;
    }
    if (next < BIG_COUNT && bigCategory) {
      beginRound("big", bigCategory, next);
      return;
    }
    setPresented(null);
    setPicked(null);
    setFeedback(null);
    setPhase("results");
  }

  function continueCycle() {
    if (!category) return;
    setCycle((value) => value + 1);
    setCycleScore(0);
    setBigCategory(null);
    beginRound("regular", category, 0);
  }

  function stopToFinal() {
    remember(score);
    setPhase("final");
  }

  return (
    <main className="min-h-screen bg-bg text-fg">
      <header className="bg-navy text-paper">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <SkyMark />
            <div>
              <p className="text-xs font-semibold tracking-wide text-gold">AreaSkyPlans</p>
              <p className="text-lg leading-none font-semibold">Quiz</p>
            </div>
          </div>
          <nav className="hidden gap-4 text-sm text-paper sm:flex" aria-label="Round">
            <span className={phase === "play" && round === "regular" ? "font-semibold text-gold" : ""}>Regular · 7</span>
            <span className={phase === "play" && round === "big" ? "font-semibold text-gold" : ""}>Big Quiz · 5</span>
            <span className={phase === "results" || phase === "final" ? "font-semibold text-gold" : ""}>Results</span>
          </nav>
          <div className="flex gap-2 text-sm">
            <Hud label="Score" value={String(score)} />
            <Hud label="Correct" value={answered ? `${correct}/${answered}` : "0"} />
            <Hud label="Best" value={String(best)} />
          </div>
        </div>
      </header>

      <div className="mx-auto w-full max-w-4xl px-4 py-6 sm:px-6">
        {phase === "welcome" && (
          <Welcome
            best={best}
            onStart={() => {
              setCategory(null);
              setPhase("pick");
              setRound("regular");
            }}
          />
        )}

        {phase === "pick" && (
          <CategoryPick
            title={round === "big" ? "Pick a Big Quiz category" : "Pick a category"}
            hint={
              round === "big"
                ? "Five harder questions. A correct answer is worth 2 points."
                : "Seven questions, one at a time. Then you choose a category for the Big Quiz."
            }
            selected={round === "big" ? bigCategory : category}
            onSelect={(id) => {
              if (round === "big") setBigCategory(id);
              else setCategory(id);
            }}
            actionLabel={round === "big" ? "Start Big Quiz" : "Start"}
            disabled={round === "big" ? !bigCategory : !category}
            onAction={() => {
              if (round === "big" && bigCategory) beginRound("big", bigCategory, 0);
              else startGame();
            }}
            onStop={round === "big" ? stopToFinal : undefined}
          />
        )}

        {phase === "play" && presented && (
          <PlayCard
            presented={presented}
            picked={picked}
            round={round}
            index={index}
            total={totalInRound}
            cycle={cycle}
            categoryName={categoryName}
            answered={answered}
            correct={correct}
            pointsEach={pointsEach}
            onPick={chooseAnswer}
            onNext={advance}
            onStop={stopToFinal}
            feedback={feedback}
            loading={loading}
          />
        )}

        {phase === "play" && loading && !presented && (
          <p className="text-muted">Loading a question…</p>
        )}

        {phase === "play" && questionError && !loading && (
          <section className="border border-line bg-paper p-5" role="alert">
            <p className="font-semibold text-bad">{questionError}</p>
            <button
              type="button"
              onClick={() => {
                if (activeCategory) void beginRound(round, activeCategory, index);
              }}
              className="btn-primary mt-4"
              disabled={!activeCategory}
            >
              Try again
            </button>
          </section>
        )}

        {phase === "results" && (
          <Results
            cycle={cycle}
            cycleScore={cycleScore}
            score={score}
            answered={answered}
            correct={correct}
            best={best}
            onContinue={continueCycle}
            onStop={stopToFinal}
          />
        )}

        {phase === "final" && (
          <Final
            score={score}
            answered={answered}
            correct={correct}
            best={best}
            cycles={cycle}
            onAgain={() => {
              setCategory(null);
              setRound("regular");
              setPhase("pick");
            }}
            onHome={() => setPhase("welcome")}
          />
        )}
      </div>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-sm text-muted sm:px-6">
          <p>AreaSkyPlans Quiz</p>
          <a href="/admin" className="font-semibold text-teal">
            Question bank
          </a>
          <p>1 point regular · 2 points Big Quiz · best score saved on this device</p>
        </div>
      </footer>
    </main>
  );
}

function SkyMark() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden className="shrink-0">
      <rect width="36" height="36" rx="4" fill="#163049" />
      <circle cx="24" cy="12" r="5" fill="#e09400" />
      <path d="M4 26h28v2H4z" fill="#157f76" />
      <path d="M6 24c3-4 6-4 9 0s6 4 9 0 6-4 8 0" fill="none" stroke="#f6f1e7" strokeWidth="1.5" />
    </svg>
  );
}

function Hud({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-14 rounded-sm bg-navy-2 px-2 py-1 text-center">
      <p className="text-xs leading-none text-gold">{label}</p>
      <p className="text-base leading-tight font-semibold">{value}</p>
    </div>
  );
}

function Welcome({ best, onStart }: { best: number; onStart: () => void }) {
  return (
    <section className="space-y-4">
      <div className="overflow-hidden border border-line bg-navy text-paper">
        <div className="grid lg:grid-cols-[1.3fr_1fr]">
          <div className="p-5 sm:p-7">
            <p className="text-sm font-semibold text-gold">Evening sky quiz</p>
            <h1 className="mt-2 text-3xl font-semibold leading-tight sm:text-4xl">Seven questions, then a harder round.</h1>
            <p className="mt-3 max-w-xl text-lg leading-relaxed text-paper/80">
              Pick a topic. Answer one question at a time. Then choose any category for the Big Quiz.
            </p>
            <button type="button" onClick={onStart} className="btn-primary mt-6">
              Choose a category
            </button>
          </div>
          <SkyBanner />
        </div>
      </div>
      <ol className="grid gap-3 sm:grid-cols-3">
        {[
          ["1", "Pick", "Choose one of ten categories."],
          ["2", "Answer", "Seven questions, one point each."],
          ["3", "Big Quiz", "Five harder questions, two points each."],
        ].map(([n, title, body]) => (
          <li key={n} className="border border-line bg-paper p-4">
            <p className="text-sm font-semibold text-teal">Step {n}</p>
            <p className="mt-1 text-lg font-semibold">{title}</p>
            <p className="mt-1 text-sm text-muted">{body}</p>
          </li>
        ))}
      </ol>
      <p className="text-sm text-muted">Best score on this device: {best}</p>
    </section>
  );
}

function SkyBanner() {
  return (
    <svg viewBox="0 0 320 220" className="h-full min-h-40 w-full" aria-hidden>
      <rect width="320" height="220" fill="#163049" />
      <circle cx="240" cy="58" r="28" fill="#e09400" />
      <circle cx="70" cy="40" r="1.5" fill="#f6f1e7" />
      <circle cx="110" cy="28" r="1.2" fill="#f6f1e7" />
      <circle cx="150" cy="48" r="1.2" fill="#f6f1e7" />
      <circle cx="190" cy="24" r="1.4" fill="#f6f1e7" />
      <path d="M0 150c40-28 70-28 110 0s70 28 110 0 60-28 100 0v70H0z" fill="#157f76" />
      <rect x="46" y="118" width="36" height="48" fill="#0c1a2b" />
      <rect x="54" y="128" width="8" height="8" fill="#f8e7c2" />
      <rect x="68" y="128" width="8" height="8" fill="#f8e7c2" />
      <rect x="148" y="132" width="8" height="34" fill="#0c1a2b" />
      <circle cx="152" cy="128" r="6" fill="#f6f1e7" />
    </svg>
  );
}

function CategoryPick({
  title,
  hint,
  selected,
  onSelect,
  actionLabel,
  disabled,
  onAction,
  onStop,
}: {
  title: string;
  hint: string;
  selected: CategoryId | null;
  onSelect: (id: CategoryId) => void;
  actionLabel: string;
  disabled: boolean;
  onAction: () => void;
  onStop?: () => void;
}) {
  return (
    <section className="border border-line bg-paper p-5 sm:p-6">
      <h1 className="text-2xl font-semibold text-fg">{title}</h1>
      <p className="mt-2 mb-4 text-base text-muted">{hint}</p>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {CATEGORIES.map((item) => {
          const Icon = ICONS[item.id];
          const on = selected === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              aria-pressed={on}
              className={`flex min-h-16 items-center gap-3 border bg-paper px-3 py-3 text-left ${
                on ? "border-gold bg-gold-soft" : "border-line"
              }`}
            >
              <span className="flex size-10 shrink-0 items-center justify-center bg-navy text-gold">
                <Icon className="size-5" aria-hidden />
              </span>
              <span>
                <span className="block font-semibold">{item.name}</span>
                <span className="block text-sm text-muted">{item.blurb}</span>
              </span>
            </button>
          );
        })}
      </div>
      <div className="sticky bottom-0 mt-5 flex flex-wrap gap-3 border-t border-line bg-bg py-3">
        <button type="button" disabled={disabled} onClick={onAction} className="btn-primary">
          {actionLabel}
        </button>
        {onStop && (
          <button type="button" onClick={onStop} className="btn-quiet">
            Stop and see stats
          </button>
        )}
      </div>
    </section>
  );
}

function PlayCard({
  presented,
  picked,
  round,
  index,
  total,
  cycle,
  categoryName,
  answered,
  correct,
  pointsEach,
  onPick,
  onNext,
  onStop,
  feedback,
  loading,
}: {
  presented: Presented;
  picked: number | null;
  round: Round;
  index: number;
  total: number;
  cycle: number;
  categoryName: string;
  answered: number;
  correct: number;
  pointsEach: number;
  onPick: (choice: number) => void;
  onNext: () => void;
  onStop: () => void;
  feedback: { correct: boolean; explanation: string; correctChoice: string } | null;
  loading: boolean;
}) {
  const locked = picked !== null;
  const hit = feedback ? feedback.correct : locked && picked === presented.correctIndex;
  const explain = feedback?.explanation || presented.question.explain;
  const leftAfter = total - index - 1;
  const label = round === "big" ? "Big Quiz" : "Regular round";

  return (
    <section className="border border-line bg-paper">
      <div className={`flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-paper ${round === "big" ? "bg-gold text-fg" : "bg-navy"}`}>
        <div>
          <p className={`text-xs font-semibold tracking-wide ${round === "big" ? "text-fg" : "text-gold"}`}>
            Cycle {cycle} · {label}
          </p>
          <p className="text-lg font-semibold leading-tight">{categoryName}</p>
        </div>
        <p className="text-sm">
          {correct} of {answered} correct
          <span className="block text-right">{pointsEach === 1 ? "1 point" : "2 points"} each</span>
        </p>
      </div>
      <div className="px-4 py-5 sm:px-6">
        <p className="text-sm font-semibold text-muted">
          Question {index + 1} of {total}
          {leftAfter === 0 ? " · last in this set" : ` · ${leftAfter} left after this`}
        </p>
        <div className="mt-2 mb-5 flex gap-1" aria-hidden>
          {Array.from({ length: total }, (_, step) => {
            const done = step < index || (step === index && locked);
            return <span key={step} className={`h-2 flex-1 ${done ? (round === "big" ? "bg-gold" : "bg-teal") : "bg-line"}`} />;
          })}
        </div>
        <h1 className="text-xl leading-snug font-semibold sm:text-2xl">{presented.question.prompt}</h1>
        <div className="mt-5 grid gap-2">
          {presented.choices.map((choice, choiceIndex) => {
            const isCorrect = feedback
              ? choice === feedback.correctChoice
              : choiceIndex === presented.correctIndex;
            const isPick = choiceIndex === picked;
            let tone = "border-line bg-bg";
            if (locked && isCorrect) tone = "border-ok bg-ok-bg text-ok";
            else if (locked && isPick && !isCorrect) tone = "border-bad bg-bad-bg text-bad";
            return (
              <button
                key={`${presented.question.id}-${choiceIndex}`}
                type="button"
                disabled={locked}
                onClick={() => onPick(choiceIndex)}
                className={`flex min-h-12 items-center gap-3 border px-3 py-3 text-left text-base ${tone} disabled:cursor-default`}
              >
                <span className="flex size-7 shrink-0 items-center justify-center bg-navy text-sm font-semibold text-paper">
                  {LETTERS[choiceIndex]}
                </span>
                <span>{choice}</span>
              </button>
            );
          })}
        </div>
        {locked && (
          <div className="mt-5 border-t border-line pt-4">
            <p className={`font-semibold ${hit ? "text-ok" : "text-bad"}`}>
              {loading ? "Checking…" : hit ? "Correct" : "Not quite"}
            </p>
            <p className="mt-1 text-base leading-relaxed">{explain}</p>
            <button type="button" onClick={onNext} disabled={loading} className="btn-primary mt-4 disabled:opacity-50">
              {index + 1 === total ? (round === "regular" ? "Choose Big Quiz" : "See round results") : "Next question"}
            </button>
          </div>
        )}
      </div>
      <div className="border-t border-line px-4 py-3">
        <button type="button" onClick={onStop} className="text-sm font-semibold text-teal">
          Stop and see final stats
        </button>
      </div>
    </section>
  );
}

function Results({
  cycle,
  cycleScore,
  score,
  answered,
  correct,
  best,
  onContinue,
  onStop,
}: {
  cycle: number;
  cycleScore: number;
  score: number;
  answered: number;
  correct: number;
  best: number;
  onContinue: () => void;
  onStop: () => void;
}) {
  const accuracy = answered === 0 ? 0 : Math.round((correct / answered) * 100);
  return (
    <section className="border border-line bg-paper p-5 sm:p-6">
      <p className="text-sm font-semibold text-teal">Cycle {cycle} complete</p>
      <h1 className="mt-1 text-3xl font-semibold text-fg">Big Quiz finished</h1>
      <p className="mt-3 text-base leading-relaxed text-muted">
        This cycle added {cycleScore} points. Continue to play seven more questions in the same category, then
        pick another Big Quiz. Or stop here.
      </p>
      <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label="Session score" value={String(score)} />
        <Stat label="This cycle" value={String(cycleScore)} />
        <Stat label="Correct" value={`${correct} of ${answered}`} />
        <Stat label="Accuracy" value={`${accuracy}%`} />
      </dl>
      <p className="mt-4 text-sm text-muted">Best score saved on this device: {best}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <button type="button" onClick={onContinue} className="btn-primary">
          Continue next cycle
        </button>
        <button type="button" onClick={onStop} className="btn-quiet">
          Stop and see final stats
        </button>
      </div>
    </section>
  );
}

function Final({
  score,
  answered,
  correct,
  best,
  cycles,
  onAgain,
  onHome,
}: {
  score: number;
  answered: number;
  correct: number;
  best: number;
  cycles: number;
  onAgain: () => void;
  onHome: () => void;
}) {
  const accuracy = answered === 0 ? 0 : Math.round((correct / answered) * 100);
  const isBest = score > 0 && score >= best;
  return (
    <section className="border border-line bg-paper p-5 sm:p-6">
      <p className="text-sm font-semibold text-gold">{isBest ? "New best score" : "Session over"}</p>
      <h1 className="mt-1 text-3xl font-semibold text-fg">{score} points</h1>
      <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <Stat label="Questions" value={String(answered)} />
        <Stat label="Correct" value={String(correct)} />
        <Stat label="Accuracy" value={`${accuracy}%`} />
        <Stat label="Cycles reached" value={String(cycles)} />
        <Stat label="Best saved" value={String(best)} />
      </dl>
      <div className="mt-5 flex flex-wrap gap-3">
        <button type="button" onClick={onAgain} className="btn-primary">
          Play again
        </button>
        <button type="button" onClick={onHome} className="btn-quiet">
          Back to welcome
        </button>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-line bg-bg px-3 py-3">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="text-xl font-semibold text-fg">{value}</dd>
    </div>
  );
}

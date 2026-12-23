import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { listQuestions, quizBankStats, replenishQuizBank, setQuestionActive } from "@/lib/quiz/server";

export const Route = createFileRoute("/admin")({
  component: Admin,
});

function Admin() {
  const [note, setNote] = useState("Open the bank to load counts.");
  const [rows, setRows] = useState<Awaited<ReturnType<typeof listQuestions>>>([]);
  const [active, setActive] = useState(0);
  const [total, setTotal] = useState(0);

  async function refresh() {
    try {
      const stats = await quizBankStats();
      const list = await listQuestions();
      setActive(stats.active); setTotal(stats.total); setRows(list);
      const failed = stats.jobs.filter((job) => job.status === "failed").length;
      setNote(stats.active + " active of " + stats.total + ". Recent failed jobs: " + failed + ".");
    } catch {
      setNote("Access denied or unable to load the question bank. Configure administrator access to continue.");
      setRows([]);
    }
  }

  return (
    <main className="min-h-screen bg-bg px-4 py-6 text-fg">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm font-semibold text-teal">AreaSkyPlans</p>
        <h1 className="text-2xl font-semibold">Question bank</h1>
        <p className="mt-2 text-muted">
          {active} active · {total} stored. Questions are saved in the site database and graded on the server.
          New ones are generated in batches only when you ask, and only if a category is under 100.
        </p>
        <p className="mt-2 text-sm">{note}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" className="btn-primary" onClick={() => void refresh()}>
            Refresh
          </button>
          <button
            type="button"
            className="btn-quiet"
            onClick={() =>
              void replenishQuizBank({ data: { category: "weather", difficulty: "medium" } }).then((result) => setNote(result.note || ("Saved " + result.saved + " new questions.")))
              .catch(() => setNote("Generation denied or failed. Check administrator access and server logs."))
            }
          >
            Generate a Weather batch
          </button>
        </div>
        <ul className="mt-6 space-y-2">
          {rows.map((row) => (
            <li key={row.id} className="border border-line bg-paper px-3 py-3">
              <p className="text-sm text-muted">
                {row.category} · {row.difficulty} · {row.active ? "active" : "hidden"}
              </p>
              <p className="font-semibold">{row.prompt}</p>
              <button
                type="button"
                className="mt-2 text-sm font-semibold text-teal"
                onClick={() => void setQuestionActive({ data: { id: row.id, active: !row.active } }).then(refresh).catch(() => setNote("Unable to update this question."))}
              >
                {row.active ? "Disable" : "Enable"}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}

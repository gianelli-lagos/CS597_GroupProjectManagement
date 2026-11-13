import { Link } from "react-router-dom";
import { useStore } from "../store.js";
import { Avatar } from "../components/Avatar.jsx";
import BarChart from "./BarChart.jsx";
import { BackLink, LinkIcon, btnPrimary, fmtDate, sortNewest, taskTitle } from "./shared.jsx";

export default function ContributionSummary() {
  const { members, tasks, contributions } = useStore();
  const per = members.map((m) => ({ ...m, items: sortNewest(contributions.filter((c) => c.memberId === m.id)).reverse() }));
  const total = contributions.length;

  return (
    <div className="grid gap-6">
      <div className="grid gap-3">
        <BackLink />
        <h1 className="text-2xl font-semibold">Summary</h1>
        <p className="text-sm text-slate-500">Counts show how many entries were recorded, not how much effort or quality went into each. Use them as a starting point for peer evaluations.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="mb-4 flex items-end justify-between">
            <h2 className="font-semibold">Contributions per member</h2>
            <span className="text-sm text-slate-500">{total} total</span>
          </div>
          <BarChart data={per.map((p) => p.items.length)} labels={per.map((p) => p.name)} />
        </section>

        <section className="grid content-start gap-5 rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold">Individual summaries</h2>
          {total === 0 && (
            <p className="text-sm text-slate-500">Nothing recorded yet. <Link to="/contributions/add" className={`${btnPrimary} ml-1 !py-1`}>+ Add Contribution</Link></p>
          )}
          {per.map((p) => (
            <div key={p.id}>
              <div className="flex items-center gap-3">
                <Avatar member={p} size={32} />
                <h3 className="font-medium">{p.name} — {p.items.length} {p.items.length === 1 ? "Contribution" : "Contributions"}
                  {total > 0 && <span className="ml-2 text-sm font-normal text-slate-500">{Math.round((p.items.length / total) * 100)}% of entries</span>}
                </h3>
              </div>
              {p.items.length === 0 ? (
                <p className="mt-2 text-sm text-slate-500">No contributions recorded yet.</p>
              ) : (
                <ol className="mt-2 list-decimal space-y-1 pl-12 text-sm text-slate-700">
                  {p.items.map((c) => (
                    <li key={c.id}>{c.description} <span className="text-slate-400">({fmtDate(c.date)} · {taskTitle(tasks, c.taskId)})</span>{c.proof?.url && <> <a href={c.proof.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 align-middle text-brand hover:underline"><LinkIcon className="size-3.5" />{c.proof.label}</a></>}</li>
                  ))}
                </ol>
              )}
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}

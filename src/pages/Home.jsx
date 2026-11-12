import { Link } from "react-router-dom";
import { useStore } from "../store.js";
import { EFFORT_POINTS } from "../data.js";
import StatusBadge from "../components/StatusBadge.jsx";
import EffortBadge from "../components/EffortBadge.jsx";

export default function Home() {
  const { tasks, members, currentUserId } = useStore();
  const me = members.find((m) => m.id === currentUserId);
  const mine = tasks.filter((t) => t.owners.includes(currentUserId));
  const unowned = tasks.filter((t) => t.owners.length === 0);
  const done = tasks.filter((t) => t.status === "Complete").length;
  const pct = Math.round((done / tasks.length) * 100);

  const workload = members.map((m) => {
    const owned = tasks.filter((t) => t.owners.includes(m.id));
    return { ...m, count: owned.length, points: owned.reduce((n, t) => n + EFFORT_POINTS[t.effort], 0) };
  });
  const maxPoints = Math.max(1, ...workload.map((w) => w.points));

  return (
    <div className="grid gap-8">
      <div>
        <h1 className="text-2xl font-semibold">Welcome back, {me?.name}</h1>
        <p className="mt-1 text-sm text-slate-500">
          This page is a summary. To assign an owner or change a task, open it on the Tasks page.
        </p>
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex items-end justify-between">
          <h2 className="font-semibold">Project progress</h2>
          <span className="text-sm text-slate-500">{done} of {tasks.length} tasks complete</span>
        </div>
        <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-100" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
          <div className="h-full rounded-full bg-brand transition-all" style={{ width: `${pct}%` }} />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link to="/tasks" className="rounded-md bg-brand px-3.5 py-2 text-sm font-medium text-white hover:opacity-90">Open task map</Link>
          <Link to="/tasks" state={{ adding: true }} className="rounded-md border border-slate-300 px-3.5 py-2 text-sm hover:bg-slate-50">Add a task</Link>
        </div>
      </section>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="grid content-start gap-8">
          <section>
            <h2 className="mb-3 flex items-center gap-2 font-semibold">
              Needs an owner
              {unowned.length > 0 && <span className="grid size-5 place-items-center rounded-full bg-amber-500 text-xs font-bold text-white">{unowned.length}</span>}
            </h2>
            {unowned.length === 0 ? (
              <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">Every task has an owner.</p>
            ) : (
              <div className="grid gap-3">
                {unowned.map((t) => (
                  <div key={t.id} className="flex items-center justify-between gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4">
                    <div>
                      <p className="font-medium">{t.title}</p>
                      <p className="text-sm text-slate-600">Due {t.due}</p>
                    </div>
                    <Link to="/tasks" state={{ openId: t.id }} className="shrink-0 rounded-md bg-white px-3 py-1.5 text-sm font-medium ring-1 ring-amber-400 hover:bg-amber-100">Assign owner</Link>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section>
            <h2 className="mb-3 font-semibold">Your tasks</h2>
            <div className="grid gap-3">
              {mine.length === 0 && <p className="text-sm text-slate-500">You have no tasks yet. Pick one up on the Tasks page.</p>}
              {mine.map((t) => (
                <Link key={t.id} to="/tasks" state={{ openId: t.id }} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm hover:border-brand">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-medium">{t.title}</h3>
                    <StatusBadge status={t.status} />
                  </div>
                  <p className="mt-1 text-sm text-slate-500">Due {t.due}</p>
                  <div className="mt-1"><EffortBadge effort={t.effort} /></div>
                </Link>
              ))}
            </div>
          </section>
        </div>

        <section>
          <h2 className="mb-1 font-semibold">Team workload</h2>
          <p className="mb-3 text-sm text-slate-500">Effort points across each person's tasks (Low 1, Medium 2, High 3).</p>
          <ul className="grid gap-3">
            {workload.map((w) => (
              <li key={w.id} className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-full bg-slate-200 text-sm font-semibold text-slate-600">{w.name[0]}</span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">{w.name}{w.id === currentUserId && <span className="font-normal text-slate-400"> (you)</span>}</p>
                    <a href={`mailto:${w.email}`} className="block truncate text-xs text-brand hover:underline">{w.email}</a>
                  </div>
                  <p className="text-right text-xs text-slate-500">{w.count} {w.count === 1 ? "task" : "tasks"}<br />{w.points} pts</p>
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-slate-400" style={{ width: `${(w.points / maxPoints) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

import { Link, useLocation } from "react-router-dom";
import { useStore } from "../store.js";
import { Avatar, AvatarStack } from "../components/Avatar.jsx";
import { btnPrimary, btnSecondary, fmtDate, sortNewest } from "./shared.jsx";

function Stat({ label, value, sub }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-4 py-3">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-semibold tabular-nums">{value}</p>
      {sub && <p className="mt-0.5 truncate text-xs text-slate-500">{sub}</p>}
    </div>
  );
}

export default function ContributionsHome() {
  const { members, tasks, contributions } = useStore();
  const { state } = useLocation();
  const total = contributions.length;
  const rows = members.map((m) => {
    const mine = sortNewest(contributions.filter((c) => c.memberId === m.id));
    return { ...m, count: mine.length, last: mine[0]?.date };
  });
  const maxCount = Math.max(1, ...rows.map((r) => r.count));
  const active = rows.filter((r) => r.count > 0).length;
  const latest = sortNewest(contributions)[0];
  const withProof = contributions.filter((c) => c.proof?.url).length;
  const covered = new Set(contributions.filter((c) => c.taskId).map((c) => c.taskId)).size;

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="grid gap-3">
          <h1 className="text-2xl font-semibold">Contributions</h1>
          <div className="flex items-center gap-3">
            <AvatarStack members={members} />
            <span className="text-sm text-slate-500">{members.length} members</span>
          </div>
        </div>
        <Link to="/contributions/add" className={btnPrimary}>+ Add Contribution</Link>
      </div>

      {state?.added && (
        <p role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          Contribution added for {state.added}. {state.addedId && <Link className="ml-2 font-medium underline" to={`/contributions/history?entry=${encodeURIComponent(state.addedId)}`}>View contribution</Link>}
        </p>
      )}

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <Stat label="Total entries" value={total} />
        <Stat label="Members contributing" value={`${active} of ${members.length}`} />
        <Stat label="Tasks covered" value={`${covered} of ${tasks.length}`} />
        <Stat label="With proof" value={`${withProof} of ${total}`} />
        <Stat label="Latest entry" value={latest ? fmtDate(latest.date) : "—"} sub={latest ? members.find((m) => m.id === latest.memberId)?.name : "Nothing recorded yet"} />
      </div>

      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <caption className="sr-only">Contributions per member</caption>
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">Member</th>
                <th scope="col" className="px-4 py-3 font-medium"># Contributions</th>
                <th scope="col" className="px-4 py-3 font-medium">Last entry</th>
                <th scope="col" className="px-4 py-3 text-right font-medium">View Contributions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((r) => (
                <tr key={r.id}>
                  <th scope="row" className="px-4 py-3 font-medium">
                    <span className="flex items-center gap-3"><Avatar member={r} size={32} />{r.name}</span>
                  </th>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <span className="w-5 tabular-nums">{r.count}</span>
                      <div className="h-1.5 w-24 overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
                        <div className="h-full rounded-full bg-brand" style={{ width: `${(r.count / maxCount) * 100}%` }} />
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 tabular-nums text-slate-600">{r.last ? fmtDate(r.last) : "—"}</td>
                  <td className="px-4 py-3 text-right">
                    <Link to={`/contributions/history?member=${r.id}`} aria-label={`View ${r.name}'s contributions`} className={`${btnSecondary} !py-1`}>View</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <p className="text-sm text-slate-500">
        Contribution counts represent recorded entries, not the
        amount of effort or quality of work.
      </p>

      <div className="flex flex-wrap gap-3">
        <Link to="/contributions/history" className={btnSecondary}>View Contribution History</Link>
        <Link to="/contributions/summary" className={btnSecondary}>View Summary</Link>
      </div>
    </div>
  );
}

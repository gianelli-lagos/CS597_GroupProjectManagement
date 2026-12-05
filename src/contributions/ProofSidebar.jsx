import { Link } from "react-router-dom";
import TaskStatus from "../components/TaskStatus.jsx";
import { Avatar } from "../components/Avatar.jsx";
import { btnSecondary, LinkIcon, fmtDateLong, hostOf, taskTitle } from "./shared.jsx";

// history sidebar: details and proof for the selected contribution
export default function ProofSidebar({ status, contribution, member, tasks, rows, onDelete }) {
  const withProof = rows.filter((c) => c.proof?.url).length;
  return (
    <aside aria-label="Contribution proof" className="grid content-start gap-4 rounded-xl border border-slate-200 bg-white p-5 lg:sticky lg:top-6">
      <h2 className="font-semibold">Contribution proof</h2>
      {!contribution ? (
        <p className="text-sm text-slate-500">Select a contribution to see its details and proof.</p>
      ) : (
        <>
          <div className="flex items-center gap-3">
            <Avatar member={member} size={36} />
            <div>
              <p className="font-medium leading-tight">{member.name}</p>
              <p className="text-xs text-slate-500">{fmtDateLong(contribution.date)}</p>
            </div>
          </div>
          <dl className="grid gap-3 text-sm">
            <div><dt className="text-xs font-medium uppercase tracking-wide text-slate-500">Task</dt><dd className="flex flex-wrap items-center gap-2">{taskTitle(tasks, contribution.taskId)}{status && <TaskStatus status={status} />}</dd></div>
            <div><dt className="text-xs font-medium uppercase tracking-wide text-slate-500">Contribution</dt><dd>{contribution.description}</dd></div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">Proof</dt>
              <dd className="mt-1">
                {contribution.proof?.url ? (
                  <a href={contribution.proof.url} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-lg border border-slate-200 p-3 hover:border-brand">
                    <span className="grid size-8 shrink-0 place-items-center rounded-md bg-brand/10 text-brand"><LinkIcon /></span>
                    <span className="min-w-0">
                      <span className="block truncate font-medium">{contribution.proof.label}</span>
                      <span className="block truncate text-xs text-slate-500">{hostOf(contribution.proof.url)}</span>
                    </span>
                  </a>
                ) : (
                  <p className="rounded-lg border border-dashed border-slate-300 p-3 text-slate-500">No proof attached to this entry.</p>
                )}
              </dd>
            </div>
          </dl>
          <div className="flex gap-2">
            <Link to={`/contributions/edit/${encodeURIComponent(contribution.id)}`} className={btnSecondary}>Edit</Link>
            <button type="button" onClick={() => onDelete(contribution.id)} className={`${btnSecondary} text-red-600 hover:bg-red-50`}>Delete</button>
          </div>
        </>
      )}
      <p className="border-t border-slate-100 pt-3 text-xs text-slate-500">
        {rows.length === 0 ? "No entries in view." : `${withProof} of ${rows.length} entries in view have proof attached.`}
      </p>
    </aside>
  );
}

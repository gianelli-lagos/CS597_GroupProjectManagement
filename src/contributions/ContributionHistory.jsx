import { useEffect, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { useStore } from "../store.js";
import { Avatar } from "../components/Avatar.jsx";
import TaskStatus, { rowTint } from "../components/TaskStatus.jsx";
import ConfirmDialog from "../components/ConfirmDialog.jsx";
import ProofSidebar from "./ProofSidebar.jsx";
import EmptyState from "./EmptyState.jsx";
import { BackLink, GENERAL, LinkIcon, btnPrimary, btnSecondary, field, fmtDateLong, sortNewest, taskTitle } from "./shared.jsx";

export default function ContributionHistory() {
  const { members, tasks, contributions, deleteContribution } = useStore();
  const [params, setParams] = useSearchParams();
  const { state } = useLocation();
  const entry = params.get("entry");
  const oldest = params.get("sort") === "oldest";
  const [deleteId, setDeleteId] = useState(null);
  const [deleted, setDeleted] = useState(false);
  const member = params.get("member") ?? "";
  const task = params.get("task") ?? "";
  const from = params.get("from") ?? "";
  const to = params.get("to") ?? "";
  const setParam = (k) => (e) => {
    const next = new URLSearchParams(params);
    next.delete("entry");
    e.target.value ? next.set(k, e.target.value) : next.delete(k);
    setParams(next, { replace: true });
  };
  const hasFilters = member || task || from || to;

  const ordered = sortNewest(contributions);
  const rows = (oldest ? ordered.reverse() : ordered).filter((c) =>
    (!member || c.memberId === member) &&
    (!task || (task === GENERAL ? c.taskId === null : c.taskId === task)) &&
    (!from || c.date >= from) && (!to || c.date <= to));
  const [selectedId, setSelectedId] = useState(entry);
  const selected = rows.find((c) => c.id === (entry ?? selectedId)) ?? rows[0] ?? null;
  const select = (id) => {
    setSelectedId(id);
    const next = new URLSearchParams(params);
    next.delete("entry");
    setParams(next, { replace: true });
  };
  const toggleSort = () => {
    const next = new URLSearchParams(params);
    if (oldest) next.delete("sort"); else next.set("sort", "oldest");
    setParams(next, { replace: true });
  };
  useEffect(() => {
    if (entry) document.getElementById(`contribution-${entry}`)?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [entry]);
  const confirmDelete = () => {
    deleteContribution(deleteId);
    setDeleteId(null);
    setSelectedId(null);
    const next = new URLSearchParams(params);
    next.delete("entry");
    setParams(next, { replace: true });
    setDeleted(true);
  };
  const statusOf = (id) => tasks.find((t) => t.id === id)?.status;
  const byId = (id) => members.find((m) => m.id === id) ?? { id, name: "Unknown" };

  return (
    <div className="grid gap-6">
      <div className="grid gap-3">
        <BackLink />
        <h1 className="text-2xl font-semibold">Contribution History</h1>
      </div>

      <div className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-4">
        <label className="grid gap-1.5 text-xs font-medium text-slate-500">Member
          <select value={member} onChange={setParam("member")} className={`${field} contrib-control font-normal text-ink`}>
            <option value="">All members</option>
            {members.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
        </label>
        <label className="grid gap-1.5 text-xs font-medium text-slate-500">Task
          <select value={task} onChange={setParam("task")} className={`${field} contrib-control font-normal text-ink`}>
            <option value="">All tasks</option>
            <option value={GENERAL}>General project work</option>
            {tasks.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}
          </select>
        </label>
        <label className="grid gap-1.5 text-xs font-medium text-slate-500">From
          <input type="date" value={from} max={to || undefined} onChange={setParam("from")} className={`${field} contrib-control font-normal text-ink`} />
        </label>
        <label className="grid gap-1.5 text-xs font-medium text-slate-500">To
          <input type="date" value={to} min={from || undefined} onChange={setParam("to")} className={`${field} contrib-control font-normal text-ink`} />
        </label>
      </div>

      {deleted ? <p role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">Contribution deleted.</p> : state?.updated && <p role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">Contribution updated.</p>}
      <div className="grid items-start gap-6 lg:grid-cols-[1fr_320px]">
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <p className="border-b border-slate-200 px-4 py-3 text-sm text-slate-600">Select a contribution to view its details and supporting documents.</p>
        {rows.length === 0 ? (
          <EmptyState
            icon={<svg aria-hidden="true" viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01" /></svg>}
            title={contributions.length === 0 ? "No contributions yet" : "No contributions match these filters"}
            description={contributions.length === 0 ? "Record the first piece of work completed." : "Try a different member, task or date range."}
            action={contributions.length === 0
              ? <Link to="/contributions/add" className={btnPrimary}>+ Add Contribution</Link>
              : hasFilters && <button onClick={() => setParams({}, { replace: true })} className={btnSecondary}>Clear filters</button>}
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <caption className="sr-only">Contribution history, {oldest ? "oldest" : "newest"} first</caption>
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th scope="col" aria-sort={oldest ? "ascending" : "descending"} className="px-4 py-3 font-medium">
                    <button type="button" onClick={toggleSort} className="inline-flex items-center gap-1 whitespace-nowrap hover:text-brand focus-visible:outline-brand" title={oldest ? "Sort newest first" : "Sort oldest first"} aria-label={`Date: ${oldest ? "oldest first, sort newest first" : "newest first, sort oldest first"}`}>
                      Date <span aria-hidden="true" className="text-brand">{oldest ? "↑" : "↓"}</span>
                    </button>
                  </th>
                  {["Member", "Task", "Status", "Contribution", "Proof"].map((h) => <th key={h} scope="col" className="px-4 py-3 font-medium">{h}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((c) => (
                  <tr key={c.id} id={`contribution-${c.id}`} onClick={() => select(c.id)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(c.id); } }}
                    tabIndex={0} aria-selected={selected?.id === c.id}
                    className={`cursor-pointer align-top outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand/50 ${rowTint[statusOf(c.taskId)] ?? "hover:bg-slate-50"} ${entry === c.id ? "!bg-emerald-50 ring-2 ring-inset ring-emerald-500" : selected?.id === c.id ? "shadow-[inset_3px_0_0_var(--color-brand)]" : ""}`}>
                    <td className="whitespace-nowrap px-4 py-3 tabular-nums">{fmtDateLong(c.date)}</td>
                    <td className="px-4 py-3"><span className="flex items-center gap-2 font-medium"><Avatar member={byId(c.memberId)} size={28} />{byId(c.memberId).name}</span></td>
                    <td className="px-4 py-3">
                      <span className={`whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs ring-1 ring-inset ${c.taskId ? "bg-white/70 text-brand ring-brand/20" : "bg-white/70 text-slate-600 ring-slate-200"}`}>{taskTitle(tasks, c.taskId)}</span>
                    </td>
                    <td className="px-4 py-3">{c.taskId && statusOf(c.taskId) ? <TaskStatus status={statusOf(c.taskId)} /> : <span className="text-slate-300" aria-label="No status">—</span>}</td>
                    <td className="px-4 py-3">{c.description}</td>
                    <td className="px-4 py-3">{c.proof?.url ? <span className="text-brand" title="Has proof"><LinkIcon /><span className="sr-only">Has proof</span></span> : <span className="text-slate-300" aria-label="No proof">—</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
      <ProofSidebar status={selected ? statusOf(selected.taskId) : null} contribution={selected} member={selected ? byId(selected.memberId) : null} tasks={tasks} rows={rows} onDelete={setDeleteId} />
      </div>
      {deleteId && <ConfirmDialog title="Delete contribution?" message="This contribution and its proof link will be removed from the history." confirmLabel="Delete" danger onConfirm={confirmDelete} onCancel={() => setDeleteId(null)} />}
      <p className="text-xs text-slate-500">Showing {rows.length} of {contributions.length} contributions.</p>
    </div>
  );
}

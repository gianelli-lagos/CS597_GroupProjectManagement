import { useEffect, useState } from "react";
import { useStore } from "../store.js";
import { AvatarStack } from "./Avatar.jsx";
import { STATUSES, EFFORTS } from "../data.js";

export default function TaskDialog({ taskId, onClose }) {
  const { tasks, members, updateTask } = useStore();
  const task = tasks.find((t) => t.id === taskId);
  const [saved, setSaved] = useState("");

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!task) return null;

  const multi = task.owners.length > 1;
  const ownerValue = multi ? "all" : task.owners[0] ?? "";

  const save = (patch, message) => {
    updateTask(task.id, patch);
    setSaved(message);
    setTimeout(() => setSaved(""), 2000);
  };

  const onOwner = (v) => {
    if (v === "all") return;
    if (v === "") return save({ owners: [] }, "Owner removed");
    const name = members.find((m) => m.id === v).name;
    save({ owners: [v] }, `${name} is now the owner`);
  };

  const field = "w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20";

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-900/40 p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={task.title} onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4">
          <h2 className="text-2xl font-semibold">{task.title}</h2>
          <button onClick={onClose} aria-label="Close" className="rounded-md px-2 py-1 text-slate-400 hover:bg-slate-100 hover:text-ink">✕</button>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="text-sm"><span className="mb-1 block text-slate-500">Due date</span>
            <input className={field} value={task.due} onChange={(e) => updateTask(task.id, { due: e.target.value })} />
          </label>
          <label className="text-sm"><span className="mb-1 block text-slate-500">Owner</span>
            {task.owners.length > 0 && <span className="mb-2 block"><AvatarStack members={members.filter((m) => task.owners.includes(m.id))} size={28} /></span>}
            <select className={field} value={ownerValue} onChange={(e) => onOwner(e.target.value)}>
              <option value="">No owner</option>
              {multi && <option value="all">All members</option>}
              {members.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
            </select>
          </label>
          <label className="text-sm"><span className="mb-1 block text-slate-500">Level of effort</span>
            <select className={field} value={task.effort} onChange={(e) => save({ effort: e.target.value }, `Effort set to ${e.target.value}`)}>
              {EFFORTS.map((x) => <option key={x}>{x}</option>)}
            </select>
          </label>
          <label className="text-sm"><span className="mb-1 block text-slate-500">Status</span>
            <select className={field} value={task.status} onChange={(e) => save({ status: e.target.value }, `Status set to ${e.target.value}`)}>
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
        </div>

        <label className="mt-4 block text-sm"><span className="mb-1 block text-slate-500">Description</span>
          <textarea className={field} rows={3} placeholder="Add details so teammates know what done looks like"
            value={task.description} onChange={(e) => updateTask(task.id, { description: e.target.value })} />
        </label>

        <div className="mt-4">
          <span className="mb-2 block text-sm text-slate-500">Related documents</span>
          <div className="flex flex-wrap gap-2">
            {task.docs.map((d) => (
              <button key={d.label} onClick={() => setSaved(`Opening ${d.label} (demo)`)}
                className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm hover:bg-slate-100">
                <span className="font-medium">{d.type}</span> <span className="text-slate-500">{d.label}</span>
              </button>
            ))}
          </div>
        </div>

        <p className="mt-4 h-5 text-sm text-emerald-700" aria-live="polite">{saved}</p>
      </div>
    </div>
  );
}

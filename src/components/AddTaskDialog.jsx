import { useEffect, useState } from "react";
import { useStore } from "../store.js";
import { EFFORTS } from "../data.js";

const field = "w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20";

export default function AddTaskDialog({ onClose, onCreated }) {
  const { tasks, members, addTask } = useStore();
  const [title, setTitle] = useState("");
  const [due, setDue] = useState("");
  const [owner, setOwner] = useState("");
  const [description, setDescription] = useState("");
  const [effort, setEffort] = useState("Medium");
  const [deps, setDeps] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const toggleDep = (id) => setDeps((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]));

  const submit = () => {
    if (!title.trim()) return setError("Enter a task title.");
    if (!/^\d{2}\/\d{2}$/.test(due.trim())) return setError("Enter the due date as MM/DD, for example 05/02.");

    // Place the new card one column right of its latest dependency, below anything already in that column.
    const depTasks = tasks.filter((t) => deps.includes(t.id));
    const x = depTasks.length ? Math.max(...depTasks.map((t) => t.pos.x)) + 330 : 0;
    const sameCol = tasks.filter((t) => t.pos.x === x);
    const y = sameCol.length ? Math.max(...sameCol.map((t) => t.pos.y)) + 170 : 0;

    const id = `t${Date.now()}`;
    addTask({
      id, title: title.trim(), due: due.trim(), status: "Incomplete", effort,
      owners: owner ? [owner] : [], description: description.trim(), docs: [],
      dependsOn: deps, pos: { x, y },
    });
    onClose();
    onCreated(id);
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-900/40 p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label="Add task" onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between">
          <h2 className="text-2xl font-semibold">Add task</h2>
          <button onClick={onClose} aria-label="Close" className="rounded-md px-2 py-1 text-slate-400 hover:bg-slate-100 hover:text-ink">✕</button>
        </div>

        <div className="mt-5 grid gap-4">
          <label className="text-sm"><span className="mb-1 block text-slate-500">Title</span>
            <input autoFocus className={field} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="For example, Write test plan" />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm"><span className="mb-1 block text-slate-500">Due date (MM/DD)</span>
              <input className={field} value={due} onChange={(e) => setDue(e.target.value)} placeholder="05/02" />
            </label>
            <label className="text-sm"><span className="mb-1 block text-slate-500">Owner</span>
              <select className={field} value={owner} onChange={(e) => setOwner(e.target.value)}>
                <option value="">No owner yet</option>
                {members.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
              </select>
            </label>
          </div>
          <label className="text-sm"><span className="mb-1 block text-slate-500">Level of effort</span>
            <select className={field} value={effort} onChange={(e) => setEffort(e.target.value)}>
              {EFFORTS.map((x) => <option key={x}>{x}</option>)}
            </select>
          </label>
          <label className="text-sm"><span className="mb-1 block text-slate-500">Description</span>
            <textarea className={field} rows={2} value={description} onChange={(e) => setDescription(e.target.value)} />
          </label>
          <fieldset className="text-sm">
            <legend className="mb-1 text-slate-500">Starts after (optional)</legend>
            <div className="grid gap-1.5 sm:grid-cols-2">
              {tasks.map((t) => (
                <label key={t.id} className="flex items-center gap-2 rounded-md border border-slate-200 px-3 py-2 hover:bg-slate-50">
                  <input type="checkbox" checked={deps.includes(t.id)} onChange={() => toggleDep(t.id)} />
                  <span className="truncate">{t.title}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <p className="mt-3 h-5 text-sm text-red-600" aria-live="polite">{error}</p>
        <div className="mt-2 flex justify-end gap-2">
          <button onClick={onClose} className="rounded-md border border-slate-300 px-4 py-2 text-sm hover:bg-slate-50">Cancel</button>
          <button onClick={submit} className="rounded-md bg-brand px-4 py-2 text-sm font-medium text-white hover:opacity-90">Add task</button>
        </div>
      </div>
    </div>
  );
}

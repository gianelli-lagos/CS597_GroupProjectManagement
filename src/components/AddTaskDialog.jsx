
import { useEffect, useState } from "react";
import { useStore } from "../store.js";
import { EFFORTS } from "../data.js";
import DependencyPicker from "./DependencyPicker.jsx";
import ConfirmDialog from "./ConfirmDialog.jsx";
import { validateTitle, validateDue, validateDescription, validateDueOrder, validateDoc } from "../validation.js";

const Req = () => <span className="text-red-600"> *</span>;

const field = "w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20";
const DOC_TYPES = ["Link", "PDF", "Word Doc", "TXT"];
const emptyDoc = { type: "Link", label: "", url: "" };

export default function AddTaskDialog({ onClose, onCreated }) {
  const { tasks, members, addTask } = useStore();
  const [title, setTitle] = useState("");
  const [due, setDue] = useState("");
  const [owner, setOwner] = useState("");
  const [effort, setEffort] = useState("Medium");
  const [description, setDescription] = useState("");
  const [docs, setDocs] = useState([]);
  const [doc, setDoc] = useState(emptyDoc);
  const [deps, setDeps] = useState([]);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState({});
  const [confirmDiscard, setConfirmDiscard] = useState(false);

  const dirty = !!(title.trim() || due.trim() || description.trim() || owner || docs.length || doc.label.trim() || deps.length);
  const requestClose = () => (dirty ? setConfirmDiscard(true) : onClose());

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && !confirmDiscard && requestClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const toggleDep = (id) => {
    setErrors((x) => ({ ...x, order: "" }));
    setDeps((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]));
  };

  const attachDoc = () => {
    const r = validateDoc(doc, docs);
    if (r.error) return setError(r.error);
    setDocs((d) => [...d, r.value]);
    setDoc(emptyDoc);
    setError("");
  };

  const submit = () => {
    const e = {};
    const titleErr = validateTitle(title, tasks);
    if (titleErr) e.title = titleErr;
    const d = validateDue(due);
    if (d.error) e.due = d.error;
    const descErr = validateDescription(description);
    if (descErr) e.description = descErr;
    if (d.value) {
      const orderErr = validateDueOrder(d.value, tasks, deps, []);
      if (orderErr) e.order = orderErr;
    }
    setErrors(e);

    // A document that was typed but not attached yet is validated and included automatically.
    let allDocs = docs;
    if (doc.label.trim() || doc.url.trim()) {
      const r = validateDoc(doc, docs);
      if (r.error) return setError(r.error);
      allDocs = [...docs, r.value];
    }
    setError("");
    const first = ["title", "due", "description", "order"].find((k) => e[k]);
    if (first) return document.getElementById(`field-${first === "order" ? "due" : first}`)?.focus();

    // Place the new card one column right of its latest dependency, below anything already in that column.
    const depTasks = tasks.filter((t) => deps.includes(t.id));
    const x = depTasks.length ? Math.max(...depTasks.map((t) => t.pos.x)) + 330 : 0;
    const sameCol = tasks.filter((t) => t.pos.x === x);
    const y = sameCol.length ? Math.max(...sameCol.map((t) => t.pos.y)) + 170 : 0;

    const id = `t${Date.now()}`;
    addTask({
      id, title: title.trim(), due: d.value, status: "Incomplete", effort,
      owners: owner ? [owner] : [], description: description.trim(), docs: allDocs,
      dependsOn: deps, pos: { x, y },
    });
    onClose();
    onCreated(id);
  };

  return (
    <>
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-900/40 p-4" onClick={requestClose}>
      <div role="dialog" aria-modal="true" aria-label="Add task" onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between">
          <h2 className="text-2xl font-semibold">Add task</h2>
          <button onClick={requestClose} aria-label="Close" className="rounded-md px-2 py-1 text-slate-400 hover:bg-slate-100 hover:text-ink">✕</button>
        </div>

        <p className="mt-2 text-xs text-slate-500">Fields marked <span className="text-red-600">*</span> are required.</p>
        <div className="mt-4 grid gap-4">
          <label className="text-sm"><span className="mb-1 block text-slate-500">Title<Req /></span>
            <input id="field-title" autoFocus aria-required="true" aria-invalid={!!errors.title} className={`${field} ${errors.title ? "border-red-500" : ""}`} value={title}
              onChange={(e) => { setTitle(e.target.value); setErrors((x) => ({ ...x, title: "" })); }} placeholder="For example, Write test plan" />
            {errors.title && <span className="mt-1 block text-red-600">{errors.title}</span>}
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm"><span className="mb-1 block text-slate-500">Due date (MM/DD)<Req /></span>
              <input id="field-due" aria-required="true" aria-invalid={!!(errors.due || errors.order)} className={`${field} ${errors.due || errors.order ? "border-red-500" : ""}`} value={due}
                onChange={(e) => { setDue(e.target.value); setErrors((x) => ({ ...x, due: "", order: "" })); }} placeholder="05/02" />
              {(errors.due || errors.order) && <span className="mt-1 block text-red-600">{errors.due || errors.order}</span>}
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
            <textarea id="field-description" className={field} rows={2} value={description} onChange={(e) => { setDescription(e.target.value); setErrors((x) => ({ ...x, description: "" })); }} />
            {errors.description && <span className="mt-1 block text-red-600">{errors.description}</span>}
          </label>

          <div className="text-sm">
            <span className="mb-1 block text-slate-500">Related documents (optional)</span>
            {docs.length > 0 && (
              <div className="mb-2 flex flex-wrap gap-2">
                {docs.map((d, i) => (
                  <span key={i} className="flex items-center rounded-md border border-slate-200 bg-slate-50 pl-3">
                    <span className="font-medium">{d.type}</span>&nbsp;<span className="text-slate-500">{d.label}</span>
                    <button onClick={() => setDocs(docs.filter((_, x) => x !== i))} aria-label={`Remove ${d.label}`}
                      className="px-2 py-2 text-slate-400 hover:text-red-600">✕</button>
                  </span>
                ))}
              </div>
            )}
            <div className="grid gap-2 sm:grid-cols-[120px_1fr]">
              <select className={field} value={doc.type} onChange={(e) => setDoc({ ...doc, type: e.target.value })}>
                {DOC_TYPES.map((t) => <option key={t}>{t}</option>)}
              </select>
              <input className={field} placeholder="Name, for example Requirements" value={doc.label}
                onChange={(e) => setDoc({ ...doc, label: e.target.value })} />
              <input className={`${field} sm:col-span-2`} placeholder="Link (optional)" value={doc.url}
                onChange={(e) => setDoc({ ...doc, url: e.target.value })} />
              <button type="button" onClick={attachDoc}
                className="rounded-md border border-slate-300 px-3 py-2 hover:bg-slate-50 sm:col-span-2">Attach document</button>
            </div>
          </div>

          <DependencyPicker tasks={tasks} selected={deps} onToggle={toggleDep} />
        </div>

        <p className="mt-3 h-5 text-sm text-red-600" aria-live="polite">{error || (Object.values(errors).some(Boolean) ? "Please fix the highlighted fields." : "")}</p>
        <div className="mt-2 flex justify-end gap-2">
          <button onClick={requestClose} className="rounded-md border border-slate-300 px-4 py-2 text-sm hover:bg-slate-50">Cancel</button>
          <button onClick={submit} className="rounded-md bg-brand px-4 py-2 text-sm font-medium text-white hover:opacity-90">Add task</button>
        </div>
      </div>
    </div>
    {confirmDiscard && (
      <ConfirmDialog title="Discard this new task?" message="What you've entered hasn't been added yet."
        confirmLabel="Discard" cancelLabel="Keep editing" danger onConfirm={onClose} onCancel={() => setConfirmDiscard(false)} />
    )}
    </>
  );
}


import { useEffect, useState } from "react";
import { useStore } from "../store.js";
import { STATUSES, EFFORTS } from "../data.js";
import DependencyPicker from "./DependencyPicker.jsx";
import ConfirmDialog from "./ConfirmDialog.jsx";
import { validateTitle, validateDue, validateDescription, validateDueOrder, validateDoc } from "../validation.js";
import { AvatarStack } from "./Avatar.jsx";

const field = "w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20";
const toDraft = (t) => ({ title: t.title, due: t.due, owners: t.owners, effort: t.effort, status: t.status, description: t.description, docs: t.docs, dependsOn: t.dependsOn });
const list = (a) => (a.length < 3 ? a.join(" and ") : `${a.slice(0, -1).join(", ")}, and ${a[a.length - 1]}`);
const Req = () => <span className="text-red-600"> *</span>;

export default function TaskDialog({ taskId, onClose }) {
  const { tasks, members, updateTask, deleteTask } = useStore();
  const task = tasks.find((t) => t.id === taskId);
  const [draft, setDraft] = useState(() => (task ? toDraft(task) : null));
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);
  const [confirm, setConfirm] = useState(null); // "discard" | "delete" | null
  const [addingDoc, setAddingDoc] = useState(false);
  const [doc, setDoc] = useState({ type: "Link", label: "", url: "" });
  const [docError, setDocError] = useState("");

  const dirty = !!task && !!draft && JSON.stringify(toDraft(task)) !== JSON.stringify(draft);
  const requestClose = () => (dirty ? setConfirm("discard") : onClose());

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && !confirm && requestClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!task || !draft) return null;

  const hasErrors = Object.values(errors).some(Boolean);
  const set = (patch) => { setDraft((d) => ({ ...d, ...patch })); setSaved(false); };
  const after = tasks.filter((t) => t.dependsOn.includes(task.id)).map((t) => t.title);
  const before = task.dependsOn.map((d) => tasks.find((t) => t.id === d)?.title).filter(Boolean);
  const deleteMessage = !after.length
    ? "This can't be undone."
    : before.length
    ? `${list(after)} will now start after ${list(before)}. This can't be undone.`
    : `${list(after)} will no longer wait on this task. This can't be undone.`;

  const multi = draft.owners.length > 1;
  const ownerValue = multi ? "all" : draft.owners[0] ?? "";

  const save = () => {
    const e = {};
    const titleErr = validateTitle(draft.title, tasks, task.id);
    if (titleErr) e.title = titleErr;
    const d = validateDue(draft.due);
    if (d.error) e.due = d.error;
    const descErr = validateDescription(draft.description);
    if (descErr) e.description = descErr;
    if (d.value) {
      const dependentIds = tasks.filter((t) => t.dependsOn.includes(task.id)).map((t) => t.id);
      const orderErr = validateDueOrder(d.value, tasks, draft.dependsOn, dependentIds);
      if (orderErr) e.order = orderErr;
    }
    setErrors(e);
    const first = ["title", "due", "description", "order"].find((k) => e[k]);
    if (first) return document.getElementById(`field-${first === "order" ? "due" : first}`)?.focus();
    const clean = { ...draft, title: draft.title.trim(), due: d.value, description: draft.description.trim() };
    updateTask(task.id, clean);
    setDraft(clean);
    setSaved(true);
  };

  const addDoc = () => {
    const r = validateDoc(doc, draft.docs);
    if (r.error) return setDocError(r.error);
    set({ docs: [...draft.docs, r.value] });
    setDoc({ type: "Link", label: "", url: "" });
    setDocError("");
    setAddingDoc(false);
  };

  const openDoc = (d) => {
    if (!d.url) return setDocError(`${d.label} has no link yet (demo).`);
    window.open(/^https?:\/\//.test(d.url) ? d.url : `https://${d.url}`, "_blank", "noopener");
  };

  const toggleDep = (id) => {
    setErrors((x) => ({ ...x, order: "" }));
    set({ dependsOn: draft.dependsOn.includes(id) ? draft.dependsOn.filter((x) => x !== id) : [...draft.dependsOn, id] });
  };

  return (
    <>
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-900/40 p-4" onClick={requestClose}>
      <div role="dialog" aria-modal="true" aria-label="Task details" onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4">
          <h2 className="text-2xl font-semibold">Task details</h2>
          <button onClick={requestClose} aria-label="Close" className="rounded-md px-2 py-1 text-slate-400 hover:bg-slate-100 hover:text-ink">✕</button>
        </div>
        <p className="mt-1 text-xs text-slate-500">Fields marked <span className="text-red-600">*</span> are required.</p>

        <div className="mt-4 grid gap-4">
          <label className="text-sm"><span className="mb-1 block text-slate-500">Title<Req /></span>
            <input id="field-title" aria-required="true" aria-invalid={!!errors.title} className={`${field} ${errors.title ? "border-red-500" : ""}`}
              value={draft.title} onChange={(e) => { set({ title: e.target.value }); setErrors((x) => ({ ...x, title: "" })); }} />
            {errors.title && <span className="mt-1 block text-red-600">{errors.title}</span>}
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm"><span className="mb-1 block text-slate-500">Due date (MM/DD)<Req /></span>
              <input id="field-due" aria-required="true" aria-invalid={!!(errors.due || errors.order)} className={`${field} ${errors.due || errors.order ? "border-red-500" : ""}`}
                value={draft.due} onChange={(e) => { set({ due: e.target.value }); setErrors((x) => ({ ...x, due: "", order: "" })); }} />
              {(errors.due || errors.order) && <span className="mt-1 block text-red-600">{errors.due || errors.order}</span>}
            </label>
            <label className="text-sm"><span className="mb-1 block text-slate-500">Owner</span>
              {draft.owners.length > 0 && <span className="mb-2 block"><AvatarStack members={members.filter((m) => draft.owners.includes(m.id))} size={28} /></span>}
              <select className={field} value={ownerValue} onChange={(e) => e.target.value !== "all" && set({ owners: e.target.value ? [e.target.value] : [] })}>
                <option value="">No owner</option>
                {multi && <option value="all">All members</option>}
                {members.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
              </select>
            </label>
            <label className="text-sm"><span className="mb-1 block text-slate-500">Level of effort</span>
              <select className={field} value={draft.effort} onChange={(e) => set({ effort: e.target.value })}>
                {EFFORTS.map((x) => <option key={x}>{x}</option>)}
              </select>
            </label>
            <label className="text-sm"><span className="mb-1 block text-slate-500">Status</span>
              <select className={field} value={draft.status} onChange={(e) => set({ status: e.target.value })}>
                {STATUSES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
          </div>

          <label className="text-sm"><span className="mb-1 block text-slate-500">Description</span>
            <textarea className={field} rows={3} placeholder="Add details so teammates know what done looks like"
              value={draft.description} id="field-description" onChange={(e) => { set({ description: e.target.value }); setErrors((x) => ({ ...x, description: "" })); }} />
            {errors.description && <span className="mt-1 block text-red-600">{errors.description}</span>}
          </label>

          <DependencyPicker tasks={tasks} selfId={task.id} selected={draft.dependsOn} onToggle={toggleDep} />

          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm text-slate-500">Related documents</span>
              <button onClick={() => setAddingDoc((v) => !v)} className="text-sm font-medium text-brand hover:underline">{addingDoc ? "Cancel" : "+ Add document"}</button>
            </div>
            <div className="flex flex-wrap gap-2">
              {draft.docs.length === 0 && !addingDoc && <p className="text-sm text-slate-400">No documents yet.</p>}
              {draft.docs.map((d, i) => (
                <div key={i} className="flex items-center rounded-md border border-slate-200 bg-slate-50 text-sm">
                  <button onClick={() => openDoc(d)} className="rounded-l-md px-3 py-2 hover:bg-slate-100">
                    <span className="font-medium">{d.type}</span> <span className="text-slate-500">{d.label}</span>
                  </button>
                  <button onClick={() => set({ docs: draft.docs.filter((_, x) => x !== i) })} aria-label={`Remove ${d.label}`} className="px-2 py-2 text-slate-400 hover:text-red-600">✕</button>
                </div>
              ))}
            </div>
            {addingDoc && (
              <div className="mt-3 grid gap-2 rounded-lg border border-slate-200 p-3 sm:grid-cols-[120px_1fr]">
                <select className={field} value={doc.type} onChange={(e) => setDoc({ ...doc, type: e.target.value })}>
                  {["Link", "PDF", "Word Doc", "TXT"].map((t) => <option key={t}>{t}</option>)}
                </select>
                <input className={field} placeholder="Name, for example Requirements" value={doc.label} onChange={(e) => setDoc({ ...doc, label: e.target.value })} />
                <input className={`${field} sm:col-span-2`} placeholder="Link (optional)" value={doc.url} onChange={(e) => setDoc({ ...doc, url: e.target.value })} />
                <button onClick={addDoc} className="rounded-md border border-slate-300 px-3 py-2 text-sm hover:bg-slate-50 sm:col-span-2">Add document</button>
              </div>
            )}
            {docError && <p className="mt-2 text-sm text-red-600">{docError}</p>}
          </div>
        </div>

        <div aria-live="polite" className="mt-4 min-h-9">
          {hasErrors && <p className="text-sm text-red-600">Please fix the highlighted fields before saving.</p>}
          {saved && !dirty && <p className="rounded-md bg-emerald-50 px-3 py-2 text-sm text-emerald-800">✓ Task updated. Your changes are saved.</p>}
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <button onClick={() => setConfirm("delete")} className="text-sm text-red-600 hover:underline">Delete task</button>
          <div className="flex gap-2">
            <button onClick={requestClose} className="rounded-md border border-slate-300 px-4 py-2 text-sm hover:bg-slate-50">{dirty ? "Cancel" : "Close"}</button>
            <button onClick={save} disabled={!dirty} className="rounded-md bg-brand px-4 py-2 text-sm font-medium text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40">Update task</button>
          </div>
        </div>
      </div>
    </div>
    {confirm === "discard" && (
      <ConfirmDialog title="Discard unsaved changes?" message="Your edits to this task haven't been saved."
        confirmLabel="Discard changes" cancelLabel="Keep editing" danger onConfirm={onClose} onCancel={() => setConfirm(null)} />
    )}
    {confirm === "delete" && (
      <ConfirmDialog title={`Delete "${task.title}"?`} message={deleteMessage}
        confirmLabel="Delete task" cancelLabel="Keep task" danger onConfirm={() => { deleteTask(task.id); onClose(); }} onCancel={() => setConfirm(null)} />
    )}
    </>
  );
}

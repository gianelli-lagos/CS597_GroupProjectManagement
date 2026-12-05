import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useStore } from "../store.js";
import ConfirmDialog from "../components/ConfirmDialog.jsx";
import { Avatar } from "../components/Avatar.jsx";
import { BackLink, GENERAL, normalizeUrl, btnPrimary, btnSecondary, field, todayISO } from "./shared.jsx";

export default function AddContribution() {
  const { id } = useParams();
  const existing = useStore((s) => s.contributions.find((c) => c.id === id));
  return <ContributionForm key={id ?? "new"} existing={existing} missing={!!id && !existing} />;
}

function ContributionForm({ existing, missing }) {
  const { members, tasks, currentUserId, addContribution, updateContribution } = useStore();
  const navigate = useNavigate();
  const [initial] = useState(() => existing ? {
    memberId: existing.memberId, taskId: existing.taskId ?? GENERAL,
    description: existing.description, date: existing.date,
    proofUrl: existing.proof?.url ?? "", proofLabel: existing.proof?.label ?? "",
  } : { memberId: "", taskId: GENERAL, description: "", date: todayISO(), proofUrl: "", proofLabel: "" });
  const [form, setForm] = useState(initial);
  const [discardOpen, setDiscardOpen] = useState(false);
  const destination = existing ? `/contributions/history?entry=${encodeURIComponent(existing.id)}` : "/contributions";
  const cancel = () => {
    if (Object.keys(initial).some((key) => initial[key] !== form[key])) setDiscardOpen(true);
    else navigate(destination);
  };
  const [errors, setErrors] = useState({});
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.memberId) errs.memberId = "Select a member.";
    if (!form.description.trim()) errs.description = "Describe the work completed.";
    if (!form.date) errs.date = "Choose a date.";
    const proofUrl = normalizeUrl(form.proofUrl);
    if (proofUrl === null) errs.proofUrl = "Enter a valid link, e.g. drive.google.com/…";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    const id = existing?.id ?? `c${Date.now()}`;
    const contribution = {
      id,
      memberId: form.memberId,
      taskId: form.taskId === GENERAL ? null : form.taskId,
      description: form.description.trim(),
      date: form.date,
      proof: proofUrl ? { url: proofUrl, label: form.proofLabel.trim() || "Proof link" } : null,
    };
    if (existing) {
      updateContribution(id, contribution);
      navigate(`/contributions/history?entry=${encodeURIComponent(id)}`, { state: { updated: true } });
    } else {
      addContribution(contribution);
      navigate("/contributions", { state: { added: members.find((m) => m.id === form.memberId).name, addedId: id } });
    }
  };

  const Err = ({ id }) => (errors[id] ? <p id={`${id}-err`} className="mt-1 text-xs text-red-600">{errors[id]}</p> : null);
  const props = (id) => ({ id, "aria-invalid": !!errors[id], "aria-describedby": errors[id] ? `${id}-err` : undefined });

  if (missing) return <div className="grid gap-3"><BackLink /><p>Contribution not found.</p></div>;

  return (
    <div className="grid max-w-xl gap-6">
      <div className="grid gap-3">
        <button type="button" onClick={cancel} className={`${btnPrimary} w-fit gap-1.5 !py-1.5`}><span aria-hidden="true">←</span> Back</button>
        <h1 className="text-2xl font-semibold">{existing ? "Edit Contribution" : "Add Contribution"}</h1>
      </div>
      <form onSubmit={submit} noValidate className="grid gap-5 rounded-xl border border-slate-200 bg-white p-6">
        <div>
          <label htmlFor="memberId" className="mb-1 block text-sm font-medium">Member <span className="text-red-600">*</span></label>
          <div className="flex items-center gap-3">
          {form.memberId && <Avatar member={members.find((m) => m.id === form.memberId)} size={36} />}
          <select {...props("memberId")} value={form.memberId} onChange={set("memberId")} className={`${field} contrib-control`}>
            <option value="">Select member</option>
            {members.map((m) => <option key={m.id} value={m.id}>{m.name}{m.id === currentUserId ? " (you)" : ""}</option>)}
          </select>
          </div>
          <Err id="memberId" />
        </div>
        <div>
          <label htmlFor="taskId" className="mb-1 block text-sm font-medium">Task</label>
          <select id="taskId" value={form.taskId} onChange={set("taskId")} className={`${field} contrib-control`}>
            <option value={GENERAL}>General project work (no specific task)</option>
            {tasks.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="description" className="mb-1 block text-sm font-medium">Contribution <span className="text-red-600">*</span></label>
          <textarea {...props("description")} rows={4} value={form.description} onChange={set("description")}
            placeholder="e.g. Created slides 1–5 for the project presentation." className={field} />
          <Err id="description" />
        </div>
        <div>
          <label htmlFor="date" className="mb-1 block text-sm font-medium">Date <span className="text-red-600">*</span></label>
          <input {...props("date")} type="date" value={form.date} onChange={set("date")} className={`${field} contrib-control`} />
          <Err id="date" />
        </div>
        <fieldset className="grid gap-3 rounded-lg border border-slate-200 bg-slate-50/60 p-4">
          <legend className="px-1 text-sm font-medium">Proof <span className="font-normal text-slate-500">(optional)</span></legend>
          <p className="text-xs text-slate-500">Link to the slides, doc, commit or folder that shows this work. It appears in the History sidebar.</p>
          <div>
            <label htmlFor="proofUrl" className="mb-1 block text-xs font-medium text-slate-600">Link</label>
            <input {...props("proofUrl")} type="text" inputMode="url" value={form.proofUrl} onChange={set("proofUrl")} placeholder="https://" className={field} />
            <Err id="proofUrl" />
          </div>
          <div>
            <label htmlFor="proofLabel" className="mb-1 block text-xs font-medium text-slate-600">Label</label>
            <input id="proofLabel" type="text" value={form.proofLabel} onChange={set("proofLabel")} placeholder="e.g. Slides 1–5 (Google Slides)" className={field} />
          </div>
        </fieldset>
        <div className="flex gap-3">
          <button type="submit" className={btnPrimary}>{existing ? "Save changes" : "+ Add"}</button>
          <button type="button" onClick={cancel} className={btnSecondary}>Cancel</button>
        </div>
      </form>
      {discardOpen && <ConfirmDialog title="Discard changes?" message="Your unsaved contribution information will be lost." confirmLabel="Discard changes" cancelLabel="Keep editing" danger onConfirm={() => navigate(destination)} onCancel={() => setDiscardOpen(false)} />}
    </div>
  );
}

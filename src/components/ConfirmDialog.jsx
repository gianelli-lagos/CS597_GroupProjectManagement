
import { useEffect } from "react";

// In-theme replacement for window.confirm. Render it as a sibling of the dialog it guards.
export default function ConfirmDialog({ title, message, confirmLabel, cancelLabel = "Cancel", danger = false, onConfirm, onCancel }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onCancel();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCancel]);

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-slate-900/50 p-4" onClick={onCancel}>
      <div role="alertdialog" aria-modal="true" aria-labelledby="confirm-title" aria-describedby="confirm-msg"
        onClick={(e) => e.stopPropagation()} className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-200">
        <h3 id="confirm-title" className="text-lg font-semibold">{title}</h3>
        <p id="confirm-msg" className="mt-2 text-sm text-slate-600">{message}</p>
        <div className="mt-6 flex justify-end gap-2">
          <button autoFocus onClick={onCancel} className="rounded-md border border-slate-300 px-4 py-2 text-sm hover:bg-slate-50">{cancelLabel}</button>
          <button onClick={onConfirm} className={`rounded-md px-4 py-2 text-sm font-medium text-white hover:opacity-90 ${danger ? "bg-red-600" : "bg-brand"}`}>{confirmLabel}</button>
        </div>
      </div>
    </div>
  );
}

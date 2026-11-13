// based on the 21st.dev empty state
export default function EmptyState({ icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 px-6 py-12 text-center">
      {icon && (
        <div className="grid size-16 place-items-center rounded-xl border border-slate-200 bg-slate-50 text-slate-400">{icon}</div>
      )}
      <div className="grid gap-1.5">
        <p className="font-semibold">{title}</p>
        {description && <p className="max-w-sm text-sm text-slate-500">{description}</p>}
      </div>
      {action && <div className="flex flex-wrap justify-center gap-2">{action}</div>}
    </div>
  );
}

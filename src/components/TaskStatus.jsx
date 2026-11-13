// status pill styled after the 21st.dev status component
export const rowTint = {
  Complete: "bg-green-50/70 hover:bg-green-50",
  "In Progress": "bg-amber-50/70 hover:bg-amber-50",
  Incomplete: "bg-slate-100/70 hover:bg-slate-100",
};

const variants = {
  Complete: { pill: "bg-green-50 text-green-700 border-green-200", dot: "bg-green-500", pulse: false },
  "In Progress": { pill: "bg-amber-50 text-amber-700 border-amber-200", dot: "bg-amber-500", pulse: true },
  Incomplete: { pill: "bg-slate-100 text-slate-600 border-slate-200", dot: "bg-slate-400", pulse: false },
};

export default function TaskStatus({ status }) {
  const v = variants[status];
  if (!v) return null;
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-medium ${v.pill}`}>
      <span className="relative flex size-1.5" aria-hidden="true">
        {v.pulse && <span className={`absolute inline-flex size-full animate-ping rounded-full opacity-60 motion-reduce:animate-none ${v.dot}`} />}
        <span className={`relative inline-flex size-1.5 rounded-full ${v.dot}`} />
      </span>
      {status}
    </span>
  );
}

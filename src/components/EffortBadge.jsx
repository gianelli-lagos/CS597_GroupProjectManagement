import { EFFORTS } from "../data.js";

export default function EffortBadge({ effort }) {
  const level = EFFORTS.indexOf(effort) + 1;
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-slate-500" title={`${effort} effort`}>
      <span className="flex gap-0.5" aria-hidden="true">
        {[1, 2, 3].map((i) => <span key={i} className={`size-1.5 rounded-full ${i <= level ? "bg-brand" : "bg-slate-200"}`} />)}
      </span>
      {effort} effort
    </span>
  );
}

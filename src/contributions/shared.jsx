import { Link } from "react-router-dom";

export const fmtDate = (iso) => {
  const [, m, d] = iso.split("-");
  return `${Number(m)}/${Number(d)}`;
};
export const fmtDateLong = (iso) => {
  const [y, m, d] = iso.split("-");
  return `${Number(m)}/${Number(d)}/${y}`;
};
export const todayISO = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
export const GENERAL = "general";
export const taskTitle = (tasks, id) => (id ? tasks.find((t) => t.id === id)?.title ?? "Unknown task" : "General project work");
// newest first, ties go to the most recently added
export const sortNewest = (list) =>
  list.map((c, i) => [c, i]).sort((a, b) => (a[0].date < b[0].date ? 1 : a[0].date > b[0].date ? -1 : b[1] - a[1])).map(([c]) => c);

export const btnPrimary = "inline-flex items-center justify-center rounded-md bg-brand px-3.5 py-2 text-sm font-medium text-white hover:opacity-90";
export const btnSecondary = "inline-flex items-center justify-center rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm hover:bg-slate-50";
export const field = "w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20";

export function BackLink() {
  return <Link to="/contributions" className={`${btnPrimary} w-fit gap-1.5 !py-1.5`}><span aria-hidden="true">←</span> Back</Link>;
}

// returns a clean url, "" if empty, or null if invalid
export function normalizeUrl(input) {
  const v = input.trim();
  if (!v) return "";
  try {
    const u = new URL(/^https?:\/\//i.test(v) ? v : `https://${v}`);
    return u.hostname.includes(".") ? u.href : null;
  } catch { return null; }
}
export const hostOf = (url) => { try { return new URL(url).hostname.replace(/^www\./, ""); } catch { return url; } };
export function LinkIcon({ className = "size-4" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1" /><path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1" />
    </svg>
  );
}

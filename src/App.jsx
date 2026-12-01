import { NavLink, Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Tasks from "./pages/Tasks.jsx";
import Contributions from "./contributions/Contributions.jsx";
import Records from "./records/Records.jsx";
import { RecordsProvider } from "./records/recordsState.jsx";
import { useStore } from "./store.js";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/tasks", label: "Tasks" },
  { to: "/contributions", label: "Contributions" },
  { to: "/records", label: "Records" },
];

export default function App() {
  const reset = useStore((s) => s.reset);
  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center gap-8 px-6 py-3">
          <div className="flex items-center gap-3">
            <div className="grid size-9 place-items-center rounded-full bg-brand text-sm font-semibold text-white">TL</div>
            <span className="font-semibold">Team Ledger</span>
          </div>
          <nav className="flex flex-1 gap-1">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end}
                className={({ isActive }) =>
                  `rounded-md px-3 py-1.5 text-sm transition-colors ${isActive ? "bg-slate-100 font-semibold text-ink" : "text-slate-500 hover:text-ink"}`}>
                {l.label}
              </NavLink>
            ))}
          </nav>
          <button onClick={reset} className="rounded-md border border-slate-300 px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-50">
            Reset demo
          </button>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-8">
        <RecordsProvider><Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/contributions/*" element={<Contributions />} />
          <Route path="/records/*" element={<Records />} />
        </Routes></RecordsProvider>
      </main>
    </div>
  );
}

import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useRecords } from "./recordsState.jsx";
import { useStore } from "../store.js";

export default function Decisions() {
  const { decisions, addDecision, deleteDecision } = useRecords();
  const tasks = useStore((state) => state.tasks);
  const location = useLocation();
  const navigate = useNavigate();
  const [flash, setFlash] = useState(location.state?.flash ?? null);
  const [highlightId, setHighlightId] = useState(location.state?.highlightId ?? null);
  const [deleted, setDeleted] = useState(null);

  useEffect(() => {
    if (location.state?.flash) navigate(location.pathname, { replace: true, state: null });
  }, []);

  const remove = (decision) => {
    deleteDecision(decision.id);
    setDeleted(decision);
    setHighlightId(null);
    setFlash(`Deleted "${decision.title}".`);
  };

  const undoDelete = () => {
    addDecision(deleted);
    setHighlightId(deleted.id);
    setFlash(`Restored "${deleted.title}".`);
    setDeleted(null);
  };

  const [search, setSearch] = useState("");
  const [taskFilter, setTaskFilter] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");

  const filteredDecisions = useMemo(() => {
    return decisions
      .filter((decision) => {
        const searchText =
          `${decision.title} ${decision.outcome} ${decision.details || ""}`.toLowerCase();

        const matchesSearch = searchText.includes(search.toLowerCase());

        const matchesTask =
          !taskFilter || decision.linkedTaskId === taskFilter;

        return matchesSearch && matchesTask;
      })
      .sort((a, b) => {
        const comparison = new Date(a.date) - new Date(b.date);
        return sortOrder === "newest" ? -comparison : comparison;
      });
  }, [decisions, search, taskFilter, sortOrder]);

  return (
    <section className="records-page decisions-page">
      <div className="meeting-heading">
        <div>
          <p className="records-eyebrow">Records</p>
          <h1>Group Decisions History</h1>
          <p className="records-subtitle">
            Review decisions made throughout your project.
          </p>
        </div>

        <div className="decisions-heading-actions">
          <Link className="back-link" to="/records">
            ← Back to records
          </Link>

          <Link className="new-decision-button" to="/records/decisions/new">
            + Add Decision
          </Link>
        </div>
      </div>

      <div className="decisions-toolbar">
        <div className="decisions-search">
          <span>⌕</span>
          <input
            type="text"
            placeholder="Search decisions..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <select
          value={taskFilter}
          onChange={(event) => setTaskFilter(event.target.value)}
        >
          <option value="">All tasks</option>
          {tasks.map((task) => (
            <option key={task.id} value={task.id}>
              {task.title}
            </option>
          ))}
        </select>

        <select
          value={sortOrder}
          onChange={(event) => setSortOrder(event.target.value)}
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </div>

      {flash && (
        <div className="decision-flash" role="status">
          <span>✓ {flash}</span>
          <span>
            {deleted && <button type="button" onClick={undoDelete}>Undo</button>}{" "}
            <button type="button" aria-label="Dismiss" onClick={() => { setFlash(null); setDeleted(null); }}>✕</button>
          </span>
        </div>
      )}

      <div className="decisions-count">
        {filteredDecisions.length} of {decisions.length} decisions
      </div>

      <div className="decision-list">
        {filteredDecisions.length > 0 ? (
          filteredDecisions.map((decision) => {
            const linkedTask = tasks.find(
              (task) => task.id === decision.linkedTaskId
            );

            return (
              <article className={`decision-card${decision.id === highlightId ? " decision-card-new" : ""}`} key={decision.id}>
                <div className="decision-content">
                  <p className="decision-date">
                    {new Date(`${decision.date}T12:00:00`).toLocaleDateString(
                      "en-US",
                      {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      }
                    )}
                  </p>

                  <h2>{decision.title}</h2>
                  <p>{decision.outcome}</p>

                  {decision.details && (
                    <p className="decision-details">{decision.details}</p>
                  )}

                  <div className="decision-meta">
                    {linkedTask ? (
                      <Link className="decision-task" to="/tasks" state={{ openId: linkedTask.id }}>
                        Linked task: {linkedTask.title} →
                      </Link>
                    ) : (
                      <span className="decision-no-task">
                        No linked task
                      </span>
                    )}
                  </div>
                </div>
                <div className="decision-actions">
                  <Link to={`/records/decisions/${decision.id}/edit`}>Edit</Link>
                  <button type="button" onClick={() => remove(decision)}>Delete</button>
                </div>
              </article>
            );
          })
        ) : (
          <div className="decisions-empty">
            {decisions.length === 0 ? (
              <>
                <h2>No decisions recorded yet</h2>
                <p>When your group makes a decision, add it here so everyone can find it later.</p>
                <Link className="new-decision-button" to="/records/decisions/new">+ Add Decision</Link>
              </>
            ) : (
              <>
                <h2>No decisions match {search.trim() ? `"${search.trim()}"` : "this filter"}{taskFilter && search.trim() ? " for this task" : ""}</h2>
                <p>Check the spelling, try fewer words, or show all decisions again.</p>
                <button type="button" className="new-decision-button" onClick={() => { setSearch(""); setTaskFilter(""); }}>Clear search and filters</button>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

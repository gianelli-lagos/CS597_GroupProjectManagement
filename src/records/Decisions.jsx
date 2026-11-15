import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useRecords } from "./recordsState.jsx";
import { useStore } from "../store.js";

export default function Decisions() {
  const { decisions } = useRecords();
  const tasks = useStore((state) => state.tasks);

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
              <article className="decision-card" key={decision.id}>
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
                      <span className="decision-task">
                        Linked task: {linkedTask.title}
                      </span>
                    ) : (
                      <span className="decision-no-task">
                        No linked task
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })
        ) : (
          <div className="decisions-empty">
            <h2>No decisions found</h2>
            <p>Try changing your search or filters.</p>
          </div>
        )}
      </div>
    </section>
  );
}

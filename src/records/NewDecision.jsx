import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useRecords } from "./recordsState.jsx";
import { useStore } from "../store.js";

export default function NewDecision() {
  const navigate = useNavigate();
  const { id: editId } = useParams();
  const { decisions, addDecision, updateDecision } = useRecords();
  const tasks = useStore((state) => state.tasks);
  const existing = decisions.find((decision) => decision.id === editId);

  const [title, setTitle] = useState(existing?.title ?? "");
  const [date, setDate] = useState(
    existing?.date ?? new Date().toLocaleDateString("en-CA")
  );
  const [outcome, setOutcome] = useState(existing?.outcome ?? "");
  const [details, setDetails] = useState(existing?.details ?? "");
  const [taskId, setTaskId] = useState(existing?.linkedTaskId ?? "");

  const missing = [
    !title.trim() && "decision title",
    !date && "date",
    !outcome.trim() && "final decision",
  ].filter(Boolean);

  const submit = (event) => {
    event.preventDefault();

    if (missing.length) return;

    const fields = {
      date,
      title: title.trim(),
      outcome: outcome.trim(),
      details: details.trim(),
      linkedTaskId: taskId,
    };
    const id = existing ? existing.id : `decision-${Date.now()}`;

    if (existing) updateDecision(id, fields);
    else addDecision({ id, ...fields });

    navigate("/records/decisions", {
      state: { flash: `${existing ? "Updated" : "Added"} "${fields.title}".`, highlightId: id },
    });
  };

  return (
    <section className="records-page new-decision">
      <Link className="back-link" to="/records/decisions">
        ← Back to decisions
      </Link>

      <h1>{existing ? "Edit decision" : "New decision"}</h1>

      <p className="records-subtitle">
        Record a decision made by your project group.
      </p>

      <form className="discussion-form" onSubmit={submit}>
        <label>
          <span className="label-text">Decision title <span className="required-mark">*</span></span>
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="e.g. Choose a presentation date"
            autoFocus
          />
        </label>

        <label>
          <span className="label-text">Date <span className="required-mark">*</span></span>
          <input
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
          />
        </label>

        <label>
          <span className="label-text">Final decision <span className="required-mark">*</span></span>
          <textarea
            value={outcome}
            onChange={(event) => setOutcome(event.target.value)}
            placeholder="What did the group decide?"
            rows="3"
          />
        </label>

        <label>
          Reasoning / Additional details
          <span>(optional)</span>
          <textarea
            value={details}
            onChange={(event) => setDetails(event.target.value)}
            placeholder="Why was this decision made?"
            rows="4"
          />
        </label>

        <label>
          Linked task <span>(optional)</span>
          <select
            value={taskId}
            onChange={(event) => setTaskId(event.target.value)}
          >
            <option value="">No linked task</option>

            {tasks.map((task) => (
              <option key={task.id} value={task.id}>
                {task.title}
              </option>
            ))}
          </select>
        </label>

        <div className="form-actions">
          <button disabled={missing.length > 0} type="submit">
            {existing ? "Save changes" : "Add Decision"}
          </button>
          <Link className="form-cancel" to="/records/decisions">Cancel</Link>
        </div>
        {missing.length > 0 && (
          <p className="form-hint" role="status">
            To save, fill in: {missing.join(", ")}.
          </p>
        )}
      </form>
    </section>
  );
}

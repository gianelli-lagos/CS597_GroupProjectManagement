import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useRecords } from "./recordsState.jsx";
import { useStore } from "../store.js";

export default function NewDecision() {
  const navigate = useNavigate();
  const { addDecision } = useRecords();
  const tasks = useStore((state) => state.tasks);

  const [title, setTitle] = useState("");
  const [date, setDate] = useState(
    new Date().toLocaleDateString("en-CA")
  );
  const [outcome, setOutcome] = useState("");
  const [details, setDetails] = useState("");
  const [taskId, setTaskId] = useState("");

  const submit = (event) => {
    event.preventDefault();

    if (!title.trim() || !outcome.trim() || !date) return;

    const id = `decision-${Date.now()}`;

    addDecision({
      id,
      date,
      title: title.trim(),
      outcome: outcome.trim(),
      details: details.trim(),
      linkedTaskId: taskId,
    });

    navigate("/records/decisions");
  };

  return (
    <section className="records-page new-decision">
      <Link className="back-link" to="/records/decisions">
        ← Back to decisions
      </Link>

      <h1>New decision</h1>

      <p className="records-subtitle">
        Record a decision made by your project group.
      </p>

      <form className="discussion-form" onSubmit={submit}>
        <label>
          Decision title
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="e.g. Choose a presentation date"
            autoFocus
          />
        </label>

        <label>
          Date
          <input
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
          />
        </label>

        <label>
          Final decision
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

        <button
          disabled={!title.trim() || !outcome.trim() || !date}
          type="submit"
        >
          Add Decision
        </button>
      </form>
    </section>
  );
}

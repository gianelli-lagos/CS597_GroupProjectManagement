import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useRecords } from "./recordsState.jsx";

export default function NewMeetingNote() {
  const navigate = useNavigate();
  const { addMeetingNote } = useRecords();
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(new Date().toLocaleDateString("en-CA"));
  const [notes, setNotes] = useState("");
  const submit = (event) => {
    event.preventDefault();
    const noteItems = notes.split("\n").map((note) => note.trim()).filter(Boolean);
    if (!title.trim() || !date || !noteItems.length) return;
    const id = `meeting-${Date.now()}`;
    addMeetingNote({ id, date: new Date(`${date}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }), title: title.trim(), notes: noteItems });
    navigate(`/records/meeting-notes/${id}`);
  };
  return <section className="records-page new-meeting-note"><Link className="back-link" to="/records/meeting-notes">← Back to meeting notes</Link><h1>New meeting note</h1><p className="records-subtitle">Capture the key points from a project meeting.</p><form className="discussion-form" onSubmit={submit}><label>Meeting title<input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="e.g. Plan prototype testing" autoFocus /></label><label>Meeting date<input type="date" value={date} onChange={(event) => setDate(event.target.value)} /></label><label>Notes <span>One point per line</span><textarea value={notes} onChange={(event) => setNotes(event.target.value)} placeholder={"Decide who will contact interview participants\nReview the prototype before Thursday"} rows="6" /></label><button type="submit" disabled={!title.trim() || !notes.trim() || !date}>Add meeting note</button></form></section>;
}

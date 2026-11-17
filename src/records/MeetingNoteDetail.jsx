import { Link, useParams } from "react-router-dom";
import { useRecords } from "./recordsState.jsx";

export default function MeetingNoteDetail() {
  const { id } = useParams();
  const { meetingNotes } = useRecords();
  const meeting = meetingNotes.find((note) => note.id === id);
  if (!meeting) return <div className="records-empty"><strong>Meeting note not found</strong><Link to="/records/meeting-notes">Return to meeting notes</Link></div>;
  return <section className="records-page meeting-note-detail"><Link className="back-link" to="/records/meeting-notes">← Back to meeting notes</Link><p className="records-eyebrow">Meeting notes · {meeting.date}</p><h1>{meeting.title}</h1><div className="meeting-note-card"><h2>Discussion summary</h2><ul>{meeting.notes.map((note) => <li key={note}>{note}</li>)}</ul></div></section>;
}

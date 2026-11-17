import { Link } from "react-router-dom";
import { useRecords } from "./recordsState.jsx";

export default function MeetingNotes() {
  const { meetingNotes } = useRecords();
  return <section className="records-page meeting-notes"><Link className="back-link" to="/records">← Back to records</Link><div className="meeting-heading"><div><p className="records-eyebrow">Records</p><h1>Meeting notes</h1><p className="records-subtitle">Review notes from previous project meetings.</p></div><Link className="new-meeting-button" to="/records/meeting-notes/new">+ Add note</Link></div><div className="meeting-list">{meetingNotes.map((meeting) => <article className="meeting-row" key={meeting.id}><div><p>{meeting.date}</p><h2>{meeting.title}</h2></div><Link to={`/records/meeting-notes/${meeting.id}`}>View notes</Link></article>)}</div></section>;
}

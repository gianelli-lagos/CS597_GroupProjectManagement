import { Link } from "react-router-dom";
import { meetingNotes } from "./meetingNotes.js";

export default function MeetingNotes() {
  return <section className="records-page meeting-notes"><Link className="back-link" to="/records">← Back to records</Link><div className="meeting-heading"><div><p className="records-eyebrow">Records</p><h1>Meeting notes</h1><p className="records-subtitle">Review notes from previous project meetings.</p></div><span className="meeting-scope">Viewing notes</span></div><div className="meeting-list">{meetingNotes.map((meeting) => <article className="meeting-row" key={meeting.id}><div><p>{meeting.date}</p><h2>{meeting.title}</h2></div><Link to={`/records/meeting-notes/${meeting.id}`}>View notes</Link></article>)}</div></section>;
}

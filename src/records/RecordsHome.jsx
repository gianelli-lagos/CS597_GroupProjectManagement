import { Link } from "react-router-dom";
import { useRecords } from "./recordsState.jsx";
import { meetingNotes } from "./meetingNotes.js";

export default function RecordsHome() {
  const { discussions } = useRecords();
  const unread = discussions.filter((discussion) => discussion.unread).length;
  const followUp = discussions.filter((discussion) => discussion.status === "Needs follow-up").length;
  const latestMeeting = meetingNotes[meetingNotes.length - 1];
  const latestDiscussion = discussions[0];
  return (
    <section className="records-page records-home">
      <div className="records-heading">
        <div>
          <p className="records-eyebrow">Records</p>
          <h1>Project record</h1>
          <p className="records-subtitle">Stay current on meetings, group discussion, and decisions.</p>
        </div>
      </div>

      <nav className="record-tabs" aria-label="Record categories">
        <Link className="record-tab" to="/records/meeting-notes">Meeting Notes</Link>
        <Link className="record-tab" to="/records/discussions">Discussions</Link>
        <Link className="record-tab" to="/records/decisions">
          Decisions
        </Link>
      </nav>

      <section className="records-dashboard" aria-label="Records dashboard">
        <Link className="dashboard-card" to="/records/discussions?filter=unread"><span>Unread discussions</span><strong>{unread}</strong><small>Messages to catch up on</small></Link>
        <Link className="dashboard-card" to="/records/discussions?filter=follow-up"><span>Needs follow-up</span><strong>{followUp}</strong><small>Conversations still open</small></Link>
        <Link className="dashboard-card" to={`/records/meeting-notes/${latestMeeting.id}`}><span>Latest meeting</span><strong>{latestMeeting.date}</strong><small>{latestMeeting.title}</small></Link>
      </section>
      <section className="recent-activity"><div><h2>Recent activity</h2><Link to="/records/discussions">View discussions</Link></div><div className="activity-item"><span className="activity-dot" /><p><strong>{latestDiscussion.title}</strong><br /><small>{latestDiscussion.preview}</small></p></div><div className="activity-item"><span className="activity-dot activity-dot-note" /><p><strong>Meeting notes added</strong><br /><small>{latestMeeting.title}</small></p></div></section>
    </section>
  );
}

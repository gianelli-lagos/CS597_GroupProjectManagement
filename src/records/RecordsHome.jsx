import { Link } from "react-router-dom";
import { useRecords } from "./recordsState.jsx";

export default function RecordsHome() {
  const { discussions, meetingNotes, decisions } = useRecords();
  const unread = discussions.filter((discussion) => discussion.unread).length;
  const followUp = discussions.filter((discussion) => discussion.status === "Needs follow-up").length;
  const latestMeeting = meetingNotes[meetingNotes.length - 1];
  const latestDiscussion = discussions[0];
  const latestDecision = [...decisions].sort(
  (a, b) => new Date(b.date) - new Date(a.date))[0];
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
        <Link className="dashboard-card" to="/records/decisions">
          <span>Latest decision</span>
          <strong>
            {latestDecision ? latestDecision.outcome : "No decisions yet"}
          </strong>
          <small>
            {latestDecision ? latestDecision.title : "View group decisions"}
          </small>
        </Link>
      </section>
      <section className="recent-activity">
        <div>
          <h2>Recent activity</h2>
          <Link to="/records/discussions">View discussions</Link>
        </div>

        <Link
          className="activity-item"
          to={`/records/discussion/${latestDiscussion.id}`}
        >
          <span className="activity-dot" />
          <p>
            <strong>{latestDiscussion.title}</strong>
            <br />
            <small>{latestDiscussion.preview}</small>
          </p>
          <span className="activity-arrow">→</span>
        </Link>

        <Link
          className="activity-item"
          to={`/records/meeting-notes/${latestMeeting.id}`}
        >
          <span className="activity-dot activity-dot-note" />
          <p>
            <strong>Meeting notes added</strong>
            <br />
            <small>{latestMeeting.title}</small>
          </p>
          <span className="activity-arrow">→</span>
        </Link>
      </section>
    </section>
  );
}

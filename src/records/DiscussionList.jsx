import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { tagClass } from "./discussions.js";
import { useRecords } from "./recordsState.jsx";
import { useStore } from "../store.js";

export default function DiscussionList() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const initialFilter = searchParams.get("filter") === "unread" ? "Unread" : searchParams.get("filter") === "follow-up" ? "Needs follow-up" : "All statuses";
  const [filter, setFilter] = useState(initialFilter);
  const [taskFilter, setTaskFilter] = useState("");
  const { discussions } = useRecords();
  const tasks = useStore((state) => state.tasks);
  const visible = useMemo(() => discussions.filter((d) => {
    const text = `${d.title} ${d.preview} ${d.author} ${d.tags.join(" ")}`.toLowerCase();
    return text.includes(query.toLowerCase()) && (filter === "All statuses" || (filter === "Unread" ? d.unread : d.status === filter)) && (!taskFilter || d.linkedTaskId === taskFilter);
  }), [query, filter, taskFilter, discussions]);

  return (
    <section className="records-page">
      <div className="records-heading">
        <div>
          <p className="records-eyebrow">Records</p>
          <h1>Project discussions</h1>
          <p className="records-subtitle">Catch up on the conversations behind the project work.</p>
        </div>
        <div className="discussion-list-actions"><Link className="back-link !mb-0" to="/records">← Back to records</Link><Link className="new-discussion-button" to="/records/discussions/new">+ New discussion</Link></div>
      </div>

      <div className="records-toolbar">
        <label className="records-search"><span className="sr-only">Search discussions</span><span aria-hidden="true">⌕</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search discussions" /></label>
        <label className="records-filter"><span className="sr-only">Filter by status</span><select value={filter} onChange={(e) => setFilter(e.target.value)}><option>All statuses</option><option>Unread</option><option>Open</option><option>Needs follow-up</option><option>Resolved</option></select></label><label className="records-filter"><span className="sr-only">Filter by task</span><select value={taskFilter} onChange={(e) => setTaskFilter(e.target.value)}><option value="">All tasks</option>{tasks.map((task) => <option value={task.id} key={task.id}>{task.title}</option>)}</select></label>
      </div>

      <div className="records-list" aria-live="polite">
        {visible.map((discussion) => <Link className="discussion-card" key={discussion.id} to={`/records/discussion/${discussion.id}`}>
          <div className={`discussion-avatar ${discussion.unread ? "discussion-avatar-new" : ""}`}>{discussion.initials}</div>
          <div className="discussion-main">
            <div className="discussion-title-row"><h2>{discussion.title}</h2>{discussion.unread && <span className="unread-dot" aria-label="Unread" />}</div>
            <p>{discussion.preview}</p>
            <div className="discussion-meta"><span>{discussion.author}</span><span>•</span><span>{discussion.date} at {discussion.time}</span><span className="discussion-tag bg-slate-100 text-slate-700">{discussion.status}</span>{discussion.tags.filter((tag) => tag !== "Needs follow-up").map((tag) => <span key={tag} className={`discussion-tag ${tagClass(tag)}`}>{tag}</span>)}</div>
          </div>
          <span className="discussion-arrow" aria-hidden="true">→</span>
        </Link>)}
        {visible.length === 0 && <div className="records-empty"><strong>No discussions found</strong><span>Try a different search or filter.</span></div>}
      </div>
    </section>
  );
}

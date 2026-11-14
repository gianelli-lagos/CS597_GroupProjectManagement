import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useRecords } from "./recordsState.jsx";
import { useStore } from "../store.js";

const MESSAGE_LIMIT = 500;

export default function NewDiscussion() {
  const navigate = useNavigate();
  const { addDiscussion } = useRecords();
  const tasks = useStore((state) => state.tasks);
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [taskId, setTaskId] = useState("");
  const submit = (event) => { event.preventDefault(); if (!title.trim() || !message.trim()) return; const id = `discussion-${Date.now()}`; const task = tasks.find((item) => item.id === taskId); addDiscussion({ id, title: title.trim(), date: "Today", time: "Just now", author: "Mary", initials: "M", preview: message.trim(), tags: task ? [task.title] : [], linkedTaskId: taskId, status: "Open", unread: false, messages: [{ id: `${id}-1`, author: "Mary", initials: "M", time: "Just now", text: message.trim(), own: true }] }); navigate(`/records/discussion/${id}`); };
  return <section className="records-page new-discussion"><Link className="back-link" to="/records/discussions">← Back to discussions</Link><h1>New discussion</h1><p className="records-subtitle">Start a conversation the group can return to later.</p><form className="discussion-form" onSubmit={submit}><label>Discussion title<input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="e.g. Plan usability testing" autoFocus /></label><label>First message<div className="field-with-count"><textarea value={message} maxLength={MESSAGE_LIMIT} onChange={(event) => setMessage(event.target.value)} placeholder="What does the group need to discuss?" rows="5" /><span>{message.length}/{MESSAGE_LIMIT}</span></div></label><label>Linked task <span>(optional)</span><select value={taskId} onChange={(event) => setTaskId(event.target.value)}><option value="">No linked task</option>{tasks.map((task) => <option key={task.id} value={task.id}>{task.title}</option>)}</select></label><button disabled={!title.trim() || !message.trim()} type="submit">Start discussion</button></form></section>;
}

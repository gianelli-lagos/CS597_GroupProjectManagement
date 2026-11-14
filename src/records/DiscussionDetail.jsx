import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { tagClass } from "./discussions.js";
import { useRecords } from "./recordsState.jsx";

const MESSAGE_LIMIT = 500;

export default function DiscussionDetail() {
  const { id } = useParams();
  const { discussions, addMessage, markRead, updateStatus, togglePin, editMessage, deleteMessage } = useRecords();
  const discussion = discussions.find((item) => item.id === id);
  const [draft, setDraft] = useState("");
  const [replyTo, setReplyTo] = useState(null);
  const [activeTab, setActiveTab] = useState("chat");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  useEffect(() => { if (discussion) markRead(id); }, [id]);
  if (!discussion) return <div className="records-empty"><strong>Discussion not found</strong><Link to="/records">Return to discussions</Link></div>;
  const messages = discussion.messages;
  const pinnedMessages = messages.filter((message) => message.pinned);
  const jumpToMessage = (messageId) => { setActiveTab("chat"); setTimeout(() => document.getElementById(`message-${messageId}`)?.scrollIntoView({ behavior: "smooth", block: "center" }), 0); };
  const sendMessage = (event) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    addMessage(id, { id: `message-${Date.now()}`, author: "Mary", initials: "M", time: "Just now", text, own: true, replyTo: replyTo && { author: replyTo.author, text: replyTo.text } });
    setDraft("");
    setReplyTo(null);
  };
  return (
    <section className="records-page detail-page">
      <Link className="back-link" to="/records">← Back to records</Link>
      <div className="detail-heading">
        <div><p className="records-eyebrow">Discussion</p><h1>{discussion.title}</h1><p className="records-subtitle">Started by {discussion.author} on {discussion.date} at {discussion.time}</p></div>
        <div className="detail-tags"><label className="status-select"><span className="sr-only">Discussion status</span><select value={discussion.status} onChange={(event) => updateStatus(id, event.target.value)}><option>Open</option><option>Needs follow-up</option><option>Resolved</option></select></label>{discussion.tags.map((tag) => <span key={tag} className={`discussion-tag ${tagClass(tag)}`}>{tag}</span>)}</div>
      </div>
      <div className="chat-panel">
        <div className="chat-tabs" role="tablist" aria-label="Discussion content"><button type="button" className={activeTab === "chat" ? "active" : ""} onClick={() => setActiveTab("chat")} role="tab" aria-selected={activeTab === "chat"}>Chat</button><button type="button" className={activeTab === "pinned" ? "active" : ""} onClick={() => setActiveTab("pinned")} role="tab" aria-selected={activeTab === "pinned"}>Pinned {pinnedMessages.length ? `(${pinnedMessages.length})` : ""}</button></div>
        {activeTab === "chat" && <>
        {pinnedMessages.length > 0 && <div className="pinned-preview"><div className="pinned-heading"><strong>Pinned</strong><button type="button" onClick={() => setActiveTab("pinned")}>View all</button></div>{pinnedMessages.slice(0, 2).map((message) => <button className="pinned-preview-item" type="button" key={message.id} onClick={() => jumpToMessage(message.id)}><strong>{message.author}</strong><span>{message.text}</span></button>)}</div>}
        <div className="conversation" aria-label={`${discussion.title} messages`}>
          {messages.map((message, index) => <article className={`message ${message.own ? "message-own" : ""}`} key={`${message.author}-${index}`}>
            {!message.own && <div className="message-avatar">{message.initials}</div>}
            <div className="message-content" id={`message-${message.id}`}><div className="message-meta"><strong>{message.author}</strong><span>{message.time}</span>{message.edited && <span>Edited</span>}</div>{message.replyTo && <div className="reply-quote"><strong>{message.replyTo.author}</strong> {message.replyTo.text}</div>}{editingId === message.id ? <div className="edit-message"><textarea value={editText} maxLength={MESSAGE_LIMIT} onChange={(event) => setEditText(event.target.value)} rows="2" /><button type="button" onClick={() => { if (editText.trim()) editMessage(id, message.id, editText.trim()); setEditingId(null); }}>Save</button><button type="button" onClick={() => setEditingId(null)}>Cancel</button></div> : <><p>{message.text}</p>{message.attachment && <a className="message-attachment" href={message.attachment} target="_blank" rel="noreferrer">↗ Attached link</a>}</>}<div className="message-actions"><button className="message-action" type="button" onClick={() => setReplyTo(message)}>Reply</button><button className="message-action" type="button" onClick={() => togglePin(id, message.id)}>{message.pinned ? "Unpin" : "Pin"}</button>{message.author === "Mary" && <><button className="message-action" type="button" onClick={() => { setEditingId(message.id); setEditText(message.text); }}>Edit</button><button className="message-action message-action-danger" type="button" onClick={() => deleteMessage(id, message.id)}>Delete</button></>}</div></div>
          </article>)}
        </div>
        </>}
        {activeTab === "pinned" && <div className="pinned-list" role="tabpanel">{pinnedMessages.length ? pinnedMessages.map((message) => <article className="pinned-list-item" key={message.id}><div><strong>{message.author}</strong><span>{message.time}</span><p>{message.text}</p></div><div><button type="button" onClick={() => jumpToMessage(message.id)}>Go to message</button><button type="button" onClick={() => togglePin(id, message.id)}>Unpin</button></div></article>) : <p className="pinned-empty">No pinned messages yet. Use Pin below a message to keep it easy to find.</p>}</div>}
        <form className="chat-composer" onSubmit={sendMessage}>
          {replyTo && <div className="replying-to">Replying to <strong>{replyTo.author}</strong><button type="button" onClick={() => setReplyTo(null)} aria-label="Cancel reply">×</button></div>}
          <label className="sr-only" htmlFor="chat-message">Message the group</label>
          <div className="composer-input"><textarea id="chat-message" value={draft} maxLength={MESSAGE_LIMIT} onChange={(event) => setDraft(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); sendMessage(event); } }} placeholder="Write a message…" rows="2" /><span>{draft.length}/{MESSAGE_LIMIT}</span></div>
          <button type="submit" disabled={!draft.trim()}>Send <span aria-hidden="true">↑</span></button>
        </form>
      </div>
      {discussion.tags.includes("Needs follow-up") && <aside className="follow-up"><strong>Follow-up needed</strong><p>Review the interview questions and consent language before invitations are sent.</p></aside>}
    </section>
  );
}

import { useEffect, useState, useRef } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { tagClass } from "./discussions.js";
import { useRecords } from "./recordsState.jsx";

const MESSAGE_LIMIT = 500;

export default function DiscussionDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { discussions, addMessage, markRead, markUnread, updateStatus, togglePin, editMessage, deleteMessage } = useRecords();  const discussion = discussions.find((item) => item.id === id);
  const [draft, setDraft] = useState("");
  const [replyTo, setReplyTo] = useState(null);
  const [activeTab, setActiveTab] = useState("chat");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [messageToDelete, setMessageToDelete] = useState(null);
  const deleteDialogRef = useRef(null);
  useEffect(() => {
    const dialog = deleteDialogRef.current;

    if (messageToDelete !== null && dialog && !dialog.open) {
      dialog.showModal();
    } else if (messageToDelete === null && dialog?.open) {
      dialog.close();
    }
  }, [messageToDelete]);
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
      <div className="discussion-top-actions">
      <Link className="back-link" to="/records">
        ← Back to records
      </Link>

      <button
        className="mark-unread-button"
        type="button"
        onClick={() => {
          markUnread(id);
          navigate("/records/discussions");
        }}
      >
        Mark as unread
      </button>
    </div>
      <div className="detail-heading">
        <div><p className="records-eyebrow">Discussion</p><h1>{discussion.title}</h1><p className="records-subtitle">Started by {discussion.author} on {discussion.date} at {discussion.time}</p></div>
        <div className="detail-tags"><label className="status-select"><span className="sr-only">Discussion status</span><select value={discussion.status} onChange={(event) => updateStatus(id, event.target.value)}><option>Open</option><option>Needs follow-up</option><option>Resolved</option></select></label>{discussion.tags.filter((tag) => tag !== "Needs follow-up").map((tag) => <span key={tag} className={`discussion-tag ${tagClass(tag)}`}>{tag}</span>)}</div>
      </div>
      <div className="chat-panel">
        <div className="chat-tabs" role="tablist" aria-label="Discussion content"><button type="button" className={activeTab === "chat" ? "active" : ""} onClick={() => setActiveTab("chat")} role="tab" aria-selected={activeTab === "chat"}>Chat</button><button type="button" className={activeTab === "pinned" ? "active" : ""} onClick={() => setActiveTab("pinned")} role="tab" aria-selected={activeTab === "pinned"}>Pinned {pinnedMessages.length ? `(${pinnedMessages.length})` : ""}</button></div>
        {activeTab === "chat" && <>
        {pinnedMessages.length > 0 && <div className="pinned-preview"><div className="pinned-heading"><strong>Pinned</strong><button type="button" onClick={() => setActiveTab("pinned")}>View all</button></div>{pinnedMessages.slice(0, 2).map((message) => <button className="pinned-preview-item" type="button" key={message.id} onClick={() => jumpToMessage(message.id)}><strong>{message.author}</strong><span>{message.text}</span></button>)}</div>}
        <div className="conversation" aria-label={`${discussion.title} messages`}>
          {messages.map((message, index) => <article className={`message ${message.own ? "message-own" : ""}`} key={`${message.author}-${index}`}>
            {!message.own && <div className="message-avatar">{message.initials}</div>}
            <div className="message-content" id={`message-${message.id}`}><div className="message-meta"><strong>{message.author}</strong><span>{message.time}</span>{message.edited && <span>Edited</span>}</div>{message.replyTo && <div className="reply-quote"><strong>{message.replyTo.author}</strong> {message.replyTo.text}</div>}{editingId === message.id ? <div className="edit-message"><textarea value={editText} maxLength={MESSAGE_LIMIT} onChange={(event) => setEditText(event.target.value)} rows="2" /><button type="button" onClick={() => { if (editText.trim()) editMessage(id, message.id, editText.trim()); setEditingId(null); }}>Save</button><button type="button" onClick={() => setEditingId(null)}>Cancel</button></div> : <><p>{message.text}</p>{message.attachment && <a className="message-attachment" href={message.attachment} target="_blank" rel="noreferrer">↗ Attached link</a>}</>}<div className="message-actions"><button className="message-action" type="button" onClick={() => setReplyTo(message)}>Reply</button><button className="message-action" type="button" onClick={() => togglePin(id, message.id)}>{message.pinned ? "Unpin" : "Pin"}</button>{message.author === "Mary" && <><button className="message-action" type="button" onClick={() => { setEditingId(message.id); setEditText(message.text); }}>Edit</button><button className="message-action message-action-danger" type="button" onClick={() => setMessageToDelete(message.id)}>Delete</button></>}</div></div>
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
      {discussion.status == "Needs follow-up" && <aside className="follow-up"><strong>Follow-up needed</strong><p>Review the interview questions and consent language before invitations are sent.</p></aside>}
      <dialog
      ref={deleteDialogRef}
      className="delete-modal"
      aria-labelledby="delete-modal-title"
      aria-describedby="delete-modal-description"
      onCancel={() => setMessageToDelete(null)}
    >
      <div className="delete-modal-icon">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 6h18" />
          <path d="M19 6v14H5V6" />
          <path d="M9 6V3h6v3" />
          <path d="M10 10v6" />
          <path d="M14 10v6" />
        </svg>
      </div>

      <h2 id="delete-modal-title">Delete message?</h2>

      <p id="delete-modal-description">
        Are you sure you want to delete this message?
        This action cannot be undone.
      </p>

      <div className="delete-modal-actions">
        <button
          type="button"
          className="delete-modal-cancel"
          onClick={() => setMessageToDelete(null)}
          autoFocus
        >
          Cancel
        </button>

        <button
          type="button"
          className="delete-modal-confirm"
          onClick={() => {
            deleteMessage(id, messageToDelete);
            setMessageToDelete(null);
          }}
        >
          Delete message
        </button>
      </div>
    </dialog>
    </section>
  );
}

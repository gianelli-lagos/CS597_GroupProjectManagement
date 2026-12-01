
import { createContext, useContext, useState } from "react";
import { discussions as seedDiscussions } from "./discussions.js";
import { decisions as seedDecisions } from "./decisions.js";
import { meetingNotes as seedMeetingNotes } from "./meetingNotes.js";

const RecordsContext = createContext(null);
const cloneSeed = () => seedDiscussions.map((discussion) => ({ ...discussion, messages: discussion.messages.map((message) => ({ ...message })) }));
const cloneMeetingNotes = () => seedMeetingNotes.map((meeting) => ({ ...meeting, notes: [...meeting.notes] }));

export function RecordsProvider({ children }) {
  const [discussions, setDiscussions] = useState(cloneSeed);
  const addMessage = (discussionId, message) => setDiscussions((current) => current.map((discussion) => discussion.id === discussionId ? { ...discussion, messages: [...discussion.messages, message], preview: message.text, unread: false } : discussion));
  const markRead = (discussionId) => setDiscussions((current) => current.map((discussion) => discussion.id === discussionId && discussion.unread ? { ...discussion, unread: false } : discussion));
  const markUnread = (discussionId) => setDiscussions((current) => current.map((discussion) => discussion.id === discussionId ? { ...discussion, unread: true } : discussion));
  const updateStatus = (discussionId, status) => setDiscussions((current) => current.map((discussion) => discussion.id === discussionId ? { ...discussion, status } : discussion));
  const togglePin = (discussionId, messageId) => setDiscussions((current) => current.map((discussion) => discussion.id === discussionId ? { ...discussion, messages: discussion.messages.map((message) => message.id === messageId ? { ...message, pinned: !message.pinned } : message) } : discussion));
  const editMessage = (discussionId, messageId, text) => setDiscussions((current) => current.map((discussion) => discussion.id === discussionId ? { ...discussion, messages: discussion.messages.map((message) => message.id === messageId ? { ...message, text, edited: true } : message) } : discussion));
  const deleteMessage = (discussionId, messageId) => setDiscussions((current) => current.map((discussion) => discussion.id === discussionId ? { ...discussion, messages: discussion.messages.filter((message) => message.id !== messageId) } : discussion));
  const addDiscussion = (discussion) => setDiscussions((current) => [discussion, ...current]);
  const [decisions, setDecisions] = useState(seedDecisions);
  const addDecision = (decision) => setDecisions((current) => [decision, ...current]);
  const updateDecision = (id, changes) => setDecisions((current) => current.map((decision) => decision.id === id ? { ...decision, ...changes } : decision));
  const deleteDecision = (id) => setDecisions((current) => current.filter((decision) => decision.id !== id));
  const [meetingNotes, setMeetingNotes] = useState(cloneMeetingNotes);
  const addMeetingNote = (meeting) => setMeetingNotes((current) => [meeting, ...current]);
  return <RecordsContext.Provider value={{ discussions, addMessage, markRead, markUnread, updateStatus, togglePin, editMessage, deleteMessage, addDiscussion, decisions, addDecision, updateDecision, deleteDecision, meetingNotes, addMeetingNote }}>{children}</RecordsContext.Provider>;
}

export function useRecords() {
  const context = useContext(RecordsContext);
  if (!context) throw new Error("useRecords must be used within RecordsProvider");
  return context;
}

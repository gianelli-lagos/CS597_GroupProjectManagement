// Shared form validation for Task 1 (used by TaskDialog and AddTaskDialog).
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYS = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]; // no year is stored, so February allows 29
const pad = (n) => String(n).padStart(2, "0");

// "04/18" -> 418, for comparing due dates within one calendar year.
export const dueKey = (due) => {
  const [m, d] = due.split("/").map(Number);
  return m * 100 + d;
};

// Accepts 8/5 or 08/05, returns { value: "08/05" } or { error }.
export function validateDue(raw) {
  const text = raw.trim();
  if (!text) return { error: "Enter a due date as MM/DD, for example 05/02." };
  const m = text.match(/^(\d{1,2})\/(\d{1,2})$/);
  if (!m) return { error: `"${text}" isn't in the MM/DD format. Use a date like 05/02.` };
  const month = Number(m[1]);
  const day = Number(m[2]);
  if (month < 1 || month > 12) return { error: `${text} isn't a real date. The month must be 01 to 12.` };
  if (day < 1 || day > DAYS[month - 1]) return { error: `${text} isn't a real date. ${MONTHS[month - 1]} has days 1 to ${DAYS[month - 1]}.` };
  return { value: `${pad(month)}/${pad(day)}` };
}

export function validateTitle(raw, tasks, selfId) {
  const t = raw.trim();
  if (!t) return "Task title cannot be empty or contain only spaces.";
  if (t.length > 80) return `Task title must be 80 characters or fewer (currently ${t.length}).`;
  if (tasks.some((x) => x.id !== selfId && x.title.trim().toLowerCase() === t.toLowerCase()))
    return `A task named "${t}" already exists. Use a different title.`;
  return "";
}

export const validateDescription = (raw) =>
  raw.trim().length > 500 ? `Description must be 500 characters or fewer (currently ${raw.trim().length}).` : "";

// Optional link. Returns { value } (normalized with https://) or { error }.
export function validateLink(raw) {
  const text = raw.trim();
  if (!text) return { value: "" };
  if (/\s/.test(text)) return { error: "A link can't contain spaces." };
  const url = /^https?:\/\//i.test(text) ? text : `https://${text}`;
  try {
    if (!new URL(url).hostname.includes(".")) throw new Error("no domain");
    return { value: url };
  } catch {
    return { error: "Enter a valid link, for example docs.google.com/document/d/abc." };
  }
}

export function validateDoc(doc, existing = []) {
  const label = doc.label.trim();
  if (!label) return { error: "Give the document a name." };
  if (label.length > 40) return { error: `Document names must be 40 characters or fewer (currently ${label.length}).` };
  if (existing.some((d) => d.label.toLowerCase() === label.toLowerCase())) return { error: `"${label}" is already attached to this task.` };
  const link = validateLink(doc.url);
  if (link.error) return { error: link.error };
  return { value: { type: doc.type, label, url: link.value } };
}

// A task can't be due before the tasks it waits for, or after the tasks waiting on it.
export function validateDueOrder(due, tasks, prereqIds, dependentIds) {
  const k = dueKey(due);
  const late = tasks.filter((t) => prereqIds.includes(t.id) && dueKey(t.due) > k).sort((a, b) => dueKey(b.due) - dueKey(a.due))[0];
  if (late) return `Due ${due} is earlier than "${late.title}" (due ${late.due}), which this task waits for. Move this date to ${late.due} or later, or remove that dependency.`;
  const early = tasks.filter((t) => dependentIds.includes(t.id) && dueKey(t.due) < k).sort((a, b) => dueKey(a.due) - dueKey(b.due))[0];
  if (early) return `"${early.title}" (due ${early.due}) waits for this task, so this task must be due by ${early.due}. Move this date to ${early.due} or earlier.`;
  return "";
}
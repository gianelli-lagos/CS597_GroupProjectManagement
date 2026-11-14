export const discussions = [
  {
    id: "interview-plan", title: "Interview plan", date: "Apr 18", time: "2:30 PM", author: "Mary", initials: "M",
    preview: "I drafted the interview guide. Could everyone review the questions before we send the invitations?",
    tags: ["Research", "Needs follow-up"], status: "Needs follow-up", unread: true,
    messages: [
      { id: "ip-1", author: "Mary", initials: "M", time: "2:30 PM", text: "I drafted the interview guide. Could everyone review the questions before we send the invitations?", pinned: true },
      { id: "ip-2", author: "Jordan", initials: "J", time: "2:42 PM", text: "The flow looks good. I added one question about how students currently keep track of group work." },
      { id: "ip-3", author: "Taylor", initials: "T", time: "3:06 PM", text: "I can review the consent language tonight.", pinned: true },
    ],
  },
  {
    id: "prototype-scope", title: "Prototype scope", date: "Apr 17", time: "11:05 AM", author: "Jordan", initials: "J",
    preview: "For the prototype, I think we should keep the main focus on tasks, contributions, and records.",
    tags: ["Planning"], status: "Open",
    messages: [
      { id: "ps-1", author: "Jordan", initials: "J", time: "11:05 AM", text: "For the prototype, I think we should keep the main focus on tasks, contributions, and records." },
      { id: "ps-2", author: "Mike", initials: "M", time: "11:17 AM", text: "Agreed. That gives us a clear story without trying to build every possible collaboration feature." },
      { id: "ps-3", author: "Mary", initials: "M", time: "11:26 AM", text: "I will make sure the records area helps someone catch up quickly after missing a conversation." },
    ],
  },
  {
    id: "stakeholder-email", title: "Stakeholder email", date: "Apr 16", time: "4:18 PM", author: "Taylor", initials: "T",
    preview: "The email draft is ready. Please check the project timeline and let me know if anything is missing.",
    tags: ["Communication"], status: "Resolved",
    messages: [
      { id: "se-1", author: "Taylor", initials: "T", time: "4:18 PM", text: "The email draft is ready. Please check the project timeline and let me know if anything is missing." },
      { id: "se-2", author: "Mary", initials: "M", time: "4:31 PM", text: "The timeline matches our task board. I suggested a clearer subject line." },
    ],
  },
];

export const tagClass = (tag) => ({
  "Needs follow-up": "bg-amber-100 text-amber-800",
  Research: "bg-violet-100 text-violet-800",
  Planning: "bg-sky-100 text-sky-800",
  Communication: "bg-emerald-100 text-emerald-800",
}[tag] || "bg-slate-100 text-slate-700");

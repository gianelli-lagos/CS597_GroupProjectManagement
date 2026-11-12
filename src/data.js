// SHARED SEED DATA. Contributions + Records teammates: use the same member ids.
// member: { id, name }
// task:   { id, title, due, status, effort, owners: [memberId], description, docs: [{type,label}], dependsOn: [taskId], pos: {x,y} }
// status: "Complete" | "In Progress" | "Incomplete"

export const members = [
  { id: "jordan", name: "Jordan", email: "jordan@example.edu" },
  { id: "mary", name: "Mary", email: "mary@example.edu" },
  { id: "mike", name: "Mike", email: "mike@example.edu" },
  { id: "taylor", name: "Taylor", email: "taylor@example.edu" },
];

export const CURRENT_USER_ID = "mary";
// effort: "Low" | "Medium" | "High" (worth 1 / 2 / 3 points of workload)
export const EFFORTS = ["Low", "Medium", "High"];
export const EFFORT_POINTS = { Low: 1, Medium: 2, High: 3 };
export const STATUSES = ["Incomplete", "In Progress", "Complete"];

export const seedTasks = [
  { id: "t1", title: "Create List of Users", due: "04/16", status: "Complete", effort: "Low", owners: ["jordan"],
    description: "Compile the list of people we will interview.", docs: [{ type: "Word Doc", label: "Interview list" }],
    dependsOn: [], pos: { x: 0, y: 0 } },
  { id: "t2", title: "Reach out to Users", due: "04/18", status: "In Progress", effort: "Medium", owners: ["mary"],
    description: "Message each person on the list and schedule interviews.", docs: [{ type: "Link", label: "Scheduling sheet" }],
    dependsOn: ["t1"], pos: { x: 330, y: 0 } },
  { id: "t3", title: "Send Email to Stakeholders", due: "04/20", status: "In Progress", effort: "Low", owners: ["mary"],
    description: "Share the project plan and timeline with stakeholders.", docs: [{ type: "TXT", label: "Email draft" }],
    dependsOn: [], pos: { x: 330, y: 170 } },
  { id: "t4", title: "Update Documentation", due: "04/24", status: "Incomplete", effort: "Medium", owners: ["taylor"],
    description: "Fold interview findings and stakeholder replies into the docs.", docs: [{ type: "PDF", label: "Project brief" }],
    dependsOn: ["t2", "t3"], pos: { x: 660, y: 85 } },
  { id: "t5", title: "Draft Architecture", due: "04/30", status: "Incomplete", effort: "High", owners: [],
    description: "", docs: [{ type: "PDF", label: "Requirements" }, { type: "Link", label: "Diagram board" }, { type: "Word Doc", label: "Notes" }],
    dependsOn: ["t4"], pos: { x: 990, y: 85 } },
  { id: "t6", title: "Individual Assignment 1", due: "04/16", status: "In Progress", effort: "Medium", owners: ["jordan", "mary", "mike", "taylor"],
    description: "Everyone completes their own write-up.", docs: [{ type: "PDF", label: "Assignment sheet" }],
    dependsOn: [], pos: { x: 0, y: 200 } },
];

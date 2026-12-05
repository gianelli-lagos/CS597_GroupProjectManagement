
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { members, seedTasks, CURRENT_USER_ID } from "./data.js";
import { seedContributions } from "./contributions/seed.js";

// Persisted to localStorage under "teamledger-store-v2".
// Teammates: add your own slices here (e.g. contributions, meetingNotes, decisions)
// and put their seed data in data.js. reset() should restore them too.
export const useStore = create(
  persist(
    (set) => ({
      members,
      currentUserId: CURRENT_USER_ID,
      tasks: seedTasks,
      contributions: seedContributions,

      updateTask: (id, patch) =>
        set((s) => ({ tasks: s.tasks.map((t) => (t.id === id ? { ...t, ...patch } : t)) })),

      addTask: (task) => set((s) => ({ tasks: [...s.tasks, task] })),

      // Removes the task and reconnects the chain: tasks that came after it
      // now start after whatever the deleted task started after (A -> B -> C becomes A -> C).
      deleteTask: (id) =>
        set((s) => {
          const inherited = s.tasks.find((t) => t.id === id)?.dependsOn ?? [];
          return {
            tasks: s.tasks
              .filter((t) => t.id !== id)
              .map((t) =>
                t.dependsOn.includes(id)
                  ? { ...t, dependsOn: [...new Set([...t.dependsOn.filter((d) => d !== id), ...inherited])] }
                  : t
              ),
          };
        }),

      addContribution: (contribution) =>
        set((s) => ({ contributions: [...s.contributions, contribution] })),

      updateContribution: (id, patch) =>
        set((s) => ({ contributions: s.contributions.map((c) => c.id === id ? { ...c, ...patch } : c) })),

      deleteContribution: (id) =>
        set((s) => ({ contributions: s.contributions.filter((c) => c.id !== id) })),

      reset: () => set({ tasks: seedTasks, contributions: seedContributions }),
    }),
    { name: "teamledger-store-v2" }
  )
);

export const memberName = (members, id) => members.find((m) => m.id === id)?.name ?? "Unknown";

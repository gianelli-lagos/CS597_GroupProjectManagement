import { create } from "zustand";
import { persist } from "zustand/middleware";
import { members, seedTasks, CURRENT_USER_ID } from "./data.js";

// Persisted to localStorage under "teamledger-store".
// Teammates: add your own slices here (e.g. contributions, meetingNotes, decisions)
// and put their seed data in data.js. reset() should restore them too.
export const useStore = create(
  persist(
    (set) => ({
      members,
      currentUserId: CURRENT_USER_ID,
      tasks: seedTasks,

      updateTask: (id, patch) =>
        set((s) => ({ tasks: s.tasks.map((t) => (t.id === id ? { ...t, ...patch } : t)) })),

      addTask: (task) => set((s) => ({ tasks: [...s.tasks, task] })),

      reset: () => set({ tasks: seedTasks }),
    }),
    { name: "teamledger-store-v2" }
  )
);

export const memberName = (members, id) => members.find((m) => m.id === id)?.name ?? "Unknown";

import { create } from "zustand";

export const useTaskStore = create((set) => ({
  tasks: [],

  addTask: (title) =>
    set((state) => ({
      tasks: [...state.tasks, { id: Date.now(), title, done: false }],
    })),

  toggleTask: (id) =>
    set((state) => ({
      tasks: state.tasks.map((t) =>
        t.id === id ? { ...t, done: !t.done } : t
      ),
    })),

  deleteTask: (id) =>
    set((state) => ({
      tasks: state.tasks.filter((t) => t.id !== id),
    })),
}));

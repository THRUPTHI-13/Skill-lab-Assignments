import { create } from "zustand";

export const useTodoStore = create((set) => ({
  todos: [],

  add: (text) =>
    set((prev) => ({
      todos: [
        ...prev.todos,
        { id: Date.now(), text, done: false },
      ],
    })),

  toggle: (id) =>
    set((prev) => ({
      todos: prev.todos.map((t) =>
        t.id === id ? { ...t, done: !t.done } : t
      ),
    })),

  remove: (id) =>
    set((prev) => ({
      todos: prev.todos.filter((t) => t.id !== id),
    })),
}));

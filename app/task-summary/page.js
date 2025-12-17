"use client";

import { useTaskStore } from "../../store/taskStore";

export default function TaskSummary() {
  const { tasks } = useTaskStore();

  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;

  return (
    <div className="bg-white shadow-md rounded-lg p-8">
      <h2 className="text-2xl font-bold text-[#333] mb-4">Task Summary</h2>

      <p className="text-lg mb-2">Total Tasks: {total}</p>
      <p className="text-lg mb-2 text-green-600">Completed: {completed}</p>
      <p className="text-lg text-red-600">Pending: {pending}</p>
    </div>
  );
}

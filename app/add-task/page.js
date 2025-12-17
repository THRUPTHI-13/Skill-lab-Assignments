"use client";

import { useState } from "react";
import { useTaskStore } from "../../store/taskStore";

export default function AddTask() {
  const addTask = useTaskStore((state) => state.addTask);
  const [task, setTask] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (task.trim() === "") return;
    addTask(task);
    setTask("");
  };

  return (
    <div className="bg-white shadow-md rounded-lg p-8">
      <h2 className="text-2xl font-bold mb-4 text-[#333]">Add a Task</h2>

      <form onSubmit={handleSubmit} className="flex gap-4">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter your task"
          className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ffcc00]"
        />

        <button
          type="submit"
          className="bg-[#ffcc00] text-white px-5 py-2 rounded-full hover:bg-[#e6b800]"
        >
          Add
        </button>
      </form>
    </div>
  );
}

"use client";

import { useTaskStore } from "../../store/taskStore";

export default function TaskList() {
  const { tasks, toggleTask, deleteTask } = useTaskStore();

  return (
    <div>
      <h2 className="text-2xl font-bold text-[#333] mb-6">Task List</h2>

      <div className="grid gap-6">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="bg-white shadow-md rounded-lg p-6 flex justify-between items-center hover:shadow-lg"
          >
            <div>
              <p className="text-lg font-medium">{task.title}</p>
              <span
                className={`px-3 py-1 text-xs rounded-full ${
                  task.completed
                    ? "bg-green-500 text-white"
                    : "bg-red-500 text-white"
                }`}
              >
                {task.completed ? "Completed" : "Pending"}
              </span>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => toggleTask(task.id)}
                className="bg-[#ffcc00] text-white px-4 py-2 rounded-full hover:bg-[#e6b800]"
              >
                Toggle
              </button>

              <button
                onClick={() => deleteTask(task.id)}
                className="bg-red-500 text-white px-4 py-2 rounded-full hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

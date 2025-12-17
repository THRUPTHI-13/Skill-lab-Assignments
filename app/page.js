export default function Home() {
  return (
    <div className="mt-8">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-bold text-[#333] mb-4">Welcome!</h2>
        <p className="text-[#555]">
          Manage your daily tasks easily. Use the navigation bar to add tasks,
          view your task list, or check your summary.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg">
          <h3 className="text-lg font-semibold mb-2">Add New Task</h3>
          <p className="text-sm text-[#555] mb-4">Create and save a new task.</p>
          <a
            href="/add-task"
            className="bg-[#ffcc00] text-white px-4 py-2 rounded-full hover:bg-[#e6b800]"
          >
            Add Task
          </a>
        </div>

        <div className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg">
          <h3 className="text-lg font-semibold mb-2">Task List</h3>
          <p className="text-sm text-[#555] mb-4">
            View all your tasks at one place.
          </p>
          <a
            href="/task-list"
            className="bg-[#ffcc00] text-white px-4 py-2 rounded-full hover:bg-[#e6b800]"
          >
            View Tasks
          </a>
        </div>

        <div className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg">
          <h3 className="text-lg font-semibold mb-2">Summary</h3>
          <p className="text-sm text-[#555] mb-4">
            Check completed & pending stats.
          </p>
          <a
            href="/task-summary"
            className="bg-[#ffcc00] text-white px-4 py-2 rounded-full hover:bg-[#e6b800]"
          >
            View Summary
          </a>
        </div>
      </div>
    </div>
  );
}

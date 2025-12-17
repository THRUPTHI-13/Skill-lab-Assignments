"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">

        <h1 className="text-xl font-bold text-[#333]">
          Task<span className="text-[#ffcc00]">Manager</span>
        </h1>

        <div className="flex items-center gap-4">
          <Link href="/">
            <span className="hover:text-[#ffcc00] font-medium cursor-pointer">Home</span>
          </Link>

          <Link href="/add-task">
            <span className="hover:text-[#ffcc00] font-medium cursor-pointer">Add Task</span>
          </Link>

          <Link href="/task-list">
            <span className="hover:text-[#ffcc00] font-medium cursor-pointer">Task List</span>
          </Link>

          <Link href="/task-summary">
            <span className="hover:text-[#ffcc00] font-medium cursor-pointer">Summary</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}

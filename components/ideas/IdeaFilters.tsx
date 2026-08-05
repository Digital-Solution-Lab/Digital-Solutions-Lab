"use client";

import { Search } from "lucide-react";

export default function IdeaFilters() {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-4 lg:flex-row">

        <div className="flex flex-1 items-center rounded-2xl border border-gray-300 px-4">

          <Search className="text-gray-400" size={20} />

          <input
            type="text"
            placeholder="Search ideas..."
            className="w-full bg-transparent p-4 outline-none"
          />

        </div>

        <button className="rounded-2xl bg-[#00B5C8] px-8 py-4 font-semibold text-white transition hover:bg-cyan-600">
          + Submit New Idea
        </button>

      </div>
    </div>
  );
}
"use client";

import { FolderKanban } from "lucide-react";

export default function RecentProjects() {
  return (
    <div className="rounded-3xl bg-white p-8 shadow-lg border border-gray-200">

      <div className="mb-8 flex items-center gap-3">

        <FolderKanban
          size={30}
          className="text-[#00B5C8]"
        />

        <h2 className="text-2xl font-bold">
          Current Projects
        </h2>

      </div>

      <div className="flex h-72 items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50">

        <div className="text-center">

          <FolderKanban
            className="mx-auto text-[#00B5C8]"
            size={60}
          />

          <h3 className="mt-6 text-2xl font-semibold">
            No Active Projects
          </h3>

          <p className="mt-3 max-w-md text-gray-500">
            Once ideas are approved and converted into projects,
            they will appear here for tracking and collaboration.
          </p>

        </div>

      </div>

    </div>
  );
}
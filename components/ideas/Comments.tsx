"use client";

import { MessageSquare } from "lucide-react";

export default function Comments() {
  return (
    <div className="rounded-3xl border bg-white p-8 shadow-sm">

      <div className="mb-6 flex items-center gap-3">

        <MessageSquare
          className="text-[#00B5C8]"
          size={28}
        />

        <h2 className="text-2xl font-bold">
          Comments
        </h2>

      </div>

      <div className="rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 p-10 text-center">

        <MessageSquare
          size={48}
          className="mx-auto mb-4 text-gray-300"
        />

        <h3 className="text-xl font-semibold text-gray-700">
          No Comments Yet
        </h3>

        <p className="mt-2 text-gray-500">
          Team members will be able to discuss
          this innovation here.
        </p>

      </div>

    </div>
  );
}
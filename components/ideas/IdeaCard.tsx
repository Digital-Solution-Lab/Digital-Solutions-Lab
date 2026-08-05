"use client";

import Link from "next/link";
import {
  Lightbulb,
  Building2,
  Calendar,
} from "lucide-react";

import StatusBadge from "./StatusBadge";

export type IdeaCardProps = {
  id: number;
  title: string;
  category: string;
  department?: string | null;
  status: string;
  created_at?: string | null;
};

export default function IdeaCard({
  id,
  title,
  category,
  department,
  status,
  created_at,
}: IdeaCardProps) {
  return (
    <Link href={`/ideas/${id}`}>
      <div className="cursor-pointer rounded-3xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

        <div className="flex items-start justify-between">

          <div className="flex items-center gap-3">

            <div className="rounded-2xl bg-cyan-100 p-3">
              <Lightbulb
                className="text-[#00B5C8]"
                size={22}
              />
            </div>

            <div>

              <h3 className="text-lg font-bold text-gray-900">
                {title}
              </h3>

              <p className="text-sm text-gray-500">
                {category}
              </p>

            </div>

          </div>

          <StatusBadge status={status} />

        </div>

        <div className="mt-6 space-y-3">

          <div className="flex items-center gap-2 text-sm text-gray-600">

            <Building2 size={16} />

            <span>
              {department || "No Department"}
            </span>

          </div>

          <div className="flex items-center gap-2 text-sm text-gray-600">

            <Calendar size={16} />

            <span>
              {created_at
                ? new Date(
                    created_at
                  ).toLocaleDateString()
                : "Unknown"}
            </span>

          </div>

        </div>

        <div className="mt-6">

          <span className="font-semibold text-[#00B5C8]">
            View Details →
          </span>

        </div>

      </div>
    </Link>
  );
}
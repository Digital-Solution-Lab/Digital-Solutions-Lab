"use client";

import Link from "next/link";
import {
  Lightbulb,
  Trophy,
  Bot,
  GraduationCap,
} from "lucide-react";

const actions = [
  {
    title: "Submit Idea",
    description: "Share your next innovation.",
    href: "/ideas",
    icon: Lightbulb,
  },
  {
    title: "Join Challenge",
    description: "Participate in innovation challenges.",
    href: "/challenges",
    icon: Trophy,
  },
  {
    title: "AI Solutions",
    description: "Explore AI-powered tools.",
    href: "/ai-solutions",
    icon: Bot,
  },
  {
    title: "SkillUp",
    description: "Continue learning.",
    href: "/skillup",
    icon: GraduationCap,
  },
];

export default function QuickActions() {
  return (
    <div className="rounded-3xl bg-white p-8 shadow-lg border border-gray-200">

      <h2 className="mb-6 text-2xl font-bold">
        Quick Actions
      </h2>

      <div className="grid gap-4">

        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <Link
              key={action.title}
              href={action.href}
              className="flex items-center justify-between rounded-2xl border border-gray-200 p-5 transition hover:border-[#00B5C8] hover:bg-cyan-50"
            >
              <div className="flex items-center gap-4">

                <div className="rounded-xl bg-[#00B5C8] p-3 text-white">
                  <Icon size={22} />
                </div>

                <div>

                  <h3 className="font-semibold">
                    {action.title}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {action.description}
                  </p>

                </div>

              </div>

            </Link>
          );
        })}

      </div>

    </div>
  );
}
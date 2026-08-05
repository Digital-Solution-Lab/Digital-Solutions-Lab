"use client";

import {
  Users,
  Lightbulb,
  Briefcase,
  Trophy,
  Bot,
  GraduationCap,
} from "lucide-react";

const analytics = [
  {
    title: "Employees",
    value: 650,
    subtitle: "Total Workforce",
    icon: Users,
    color: "bg-cyan-50",
    iconColor: "text-cyan-600",
  },
  {
    title: "Ideas Submitted",
    value: 0,
    subtitle: "Innovation Ideas",
    icon: Lightbulb,
    color: "bg-yellow-50",
    iconColor: "text-yellow-500",
  },
  {
    title: "Active Projects",
    value: 0,
    subtitle: "Digital Projects",
    icon: Briefcase,
    color: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    title: "Innovation Challenges",
    value: 0,
    subtitle: "Currently Running",
    icon: Trophy,
    color: "bg-orange-50",
    iconColor: "text-orange-500",
  },
  {
    title: "AI Solutions",
    value: 0,
    subtitle: "Solutions Developed",
    icon: Bot,
    color: "bg-purple-50",
    iconColor: "text-purple-600",
  },
  {
    title: "SkillUp Courses",
    value: 0,
    subtitle: "Published Courses",
    icon: GraduationCap,
    color: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },
];

export default function Analytics() {
  return (
    <section className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">

      {analytics.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="group rounded-3xl border border-gray-200 bg-white p-7 shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-[#00B5C8] hover:shadow-xl"
          >
            <div className="flex items-start justify-between">

              <div>

                <p className="text-sm font-medium text-gray-500">
                  {item.title}
                </p>

                <h2 className="mt-3 text-5xl font-extrabold text-gray-900">
                  {item.value}
                </h2>

                <p className="mt-2 text-sm text-gray-400">
                  {item.subtitle}
                </p>

              </div>

              <div
                className={`rounded-2xl ${item.color} p-4 transition-transform duration-300 group-hover:scale-110`}
              >
                <Icon
                  className={item.iconColor}
                  size={34}
                />
              </div>

            </div>

            <div className="mt-6 h-2 overflow-hidden rounded-full bg-gray-100">
              <div
                className="h-full rounded-full bg-[#00B5C8]"
                style={{ width: item.value === 0 ? "4%" : "100%" }}
              />
            </div>

          </div>
        );
      })}

    </section>
  );
}
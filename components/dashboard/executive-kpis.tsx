"use client";

import {
  DollarSign,
  TrendingUp,
  Target,
  Award,
} from "lucide-react";

const executiveKPIs = [
  {
    title: "Estimated Cost Savings",
    value: "R0",
    subtitle: "Generated through innovation",
    icon: DollarSign,
    color: "bg-green-50",
    iconColor: "text-green-600",
  },
  {
    title: "Employee Participation",
    value: "0%",
    subtitle: "Innovation engagement",
    icon: TrendingUp,
    color: "bg-cyan-50",
    iconColor: "text-cyan-600",
  },
  {
    title: "Ideas Implemented",
    value: "0",
    subtitle: "Successfully delivered",
    icon: Target,
    color: "bg-orange-50",
    iconColor: "text-orange-500",
  },
  {
    title: "Innovation Score",
    value: "0",
    subtitle: "Organisation index",
    icon: Award,
    color: "bg-purple-50",
    iconColor: "text-purple-600",
  },
];

export default function ExecutiveKPIs() {
  return (
    <section className="grid gap-6 lg:grid-cols-2 xl:grid-cols-4">

      {executiveKPIs.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="group rounded-3xl bg-white border border-gray-200 p-7 shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-[#00B5C8] hover:shadow-xl"
          >
            <div className="flex items-start justify-between">

              <div>

                <p className="text-sm font-medium text-gray-500">
                  {item.title}
                </p>

                <h2 className="mt-3 text-4xl font-bold text-gray-900">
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

          </div>
        );
      })}

    </section>
  );
}
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Lightbulb,
  GraduationCap,
  Shirt,
  HeartPulse,
  Bot,
  FolderKanban,
  BarChart3,
  Trophy,
  Settings,
} from "lucide-react";

const menuItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Ideas Portal",
    href: "/ideas",
    icon: Lightbulb,
  },
  {
    title: "Innovation Challenges",
    href: "/challenges",
    icon: Trophy,
  },
  {
    title: "Project Showcase",
    href: "/projects",
    icon: FolderKanban,
  },
  {
    title: "AI Solutions",
    href: "/ai-solutions",
    icon: Bot,
  },
  {
    title: "SkillUp",
    href: "/skillup",
    icon: GraduationCap,
  },
  {
    title: "Afrishore Apparel",
    href: "/apparel",
    icon: Shirt,
  },
  {
    title: "Wellness Corner",
    href: "/wellness",
    icon: HeartPulse,
  },
  {
    title: "Analytics",
    href: "/analytics",
    icon: BarChart3,
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 flex h-screen w-80 flex-col bg-[#0F172A] text-white shadow-2xl">

      {/* Logo */}
      <div className="border-b border-white/10 px-8 py-8">

        <h1 className="text-3xl font-extrabold text-[#00B5C8]">
          AFRISHORE
        </h1>

        <h2 className="mt-1 text-2xl font-bold leading-tight text-white">
          Digital
          <br />
          Solutions Lab
        </h2>

        <p className="mt-4 text-sm text-gray-400">
          Turning Problems into Digital Products
        </p>

      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-5 py-6">

        <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-gray-500">
          Main Menu
        </p>

        <div className="space-y-2">

          {menuItems.map((item) => {
            const Icon = item.icon;

            const active = pathname === item.href;

            return (
              <Link
                key={item.title}
                href={item.href}
                className={`group flex items-center gap-4 rounded-2xl px-5 py-4 transition-all duration-300 ${
                  active
                    ? "bg-[#00B5C8] text-white shadow-lg"
                    : "text-gray-300 hover:bg-[#00B5C8] hover:text-white"
                }`}
              >
                <Icon
                  size={22}
                  className="transition-transform group-hover:scale-110"
                />

                <span className="font-medium">
                  {item.title}
                </span>
              </Link>
            );
          })}

        </div>

      </nav>

      {/* Footer */}
      <div className="border-t border-white/10 p-6">

        <Link
          href="/settings"
          className="flex items-center gap-4 rounded-2xl px-5 py-4 text-gray-300 transition-all hover:bg-[#00B5C8] hover:text-white"
        >
          <Settings size={22} />

          <span className="font-medium">
            Settings
          </span>
        </Link>

        <div className="mt-8 rounded-2xl bg-white/5 p-5">

          <h3 className="text-sm font-semibold text-white">
            Afrishore Digital Solutions Lab
          </h3>

          <p className="mt-2 text-xs leading-5 text-gray-400">
            Empowering employees to transform ideas into innovative digital
            products, intelligent automation, and business solutions.
          </p>

        </div>

      </div>

    </aside>
  );
}
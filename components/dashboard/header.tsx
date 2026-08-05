"use client";

import { Bell, Search, MessageCircle, Settings } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 rounded-3xl border border-gray-200 bg-white/90 p-6 shadow-lg backdrop-blur-md">

      <div className="flex items-center justify-between">

        {/* Left */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Dashboard
          </h1>

          <p className="mt-1 text-gray-500">
            Welcome back to the Digital Solutions Lab
          </p>
        </div>

        {/* Center */}
        <div className="hidden lg:flex w-[420px] items-center rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3">

          <Search className="mr-3 text-gray-400" size={20} />

          <input
            type="text"
            placeholder="Search ideas, projects, courses..."
            className="w-full bg-transparent outline-none"
          />

        </div>

        {/* Right */}
        <div className="flex items-center gap-4">

          <button className="rounded-xl bg-gray-100 p-3 transition hover:bg-[#00B5C8] hover:text-white">
            <MessageCircle size={20} />
          </button>

          <button className="rounded-xl bg-gray-100 p-3 transition hover:bg-[#00B5C8] hover:text-white">
            <Bell size={20} />
          </button>

          <button className="rounded-xl bg-gray-100 p-3 transition hover:bg-[#00B5C8] hover:text-white">
            <Settings size={20} />
          </button>

          <div className="flex items-center gap-3 rounded-2xl bg-[#00B5C8] px-4 py-2 text-white shadow-lg">

            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#00B5C8] font-bold">
              SM
            </div>

            <div className="hidden lg:block">

              <h3 className="font-semibold">
                Siphesihle
              </h3>

              <p className="text-sm text-white/80">
                Administrator
              </p>

            </div>

          </div>

        </div>

      </div>

    </header>
  );
}
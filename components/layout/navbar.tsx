"use client";

import Link from "next/link";
import { Menu } from "lucide-react";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-gray-200 bg-white/90 backdrop-blur-md shadow-sm">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">

        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-extrabold tracking-tight text-[#00B5C8] lg:text-3xl"
        >
          Digital Solutions Lab
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 text-gray-700 font-medium lg:flex">
          <Link
            href="/"
            className="transition hover:text-[#00B5C8]"
          >
            Home
          </Link>

          <Link
            href="/apparel"
            className="transition hover:text-[#00B5C8]"
          >
            Apparel
          </Link>

          <Link
            href="/skillup"
            className="transition hover:text-[#00B5C8]"
          >
            SkillUp
          </Link>

          <Link
            href="/ideas"
            className="transition hover:text-[#00B5C8]"
          >
            Ideas Portal
          </Link>

          <Link
            href="/wellness"
            className="transition hover:text-[#00B5C8]"
          >
            Wellness Corner
          </Link>

          <Link
            href="/contact"
            className="transition hover:text-[#00B5C8]"
          >
            Contact
          </Link>
        </nav>

        {/* Login Button */}
        <Link
          href="/dashboard"
          className="hidden rounded-xl bg-[#00B5C8] px-6 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#0099AA] hover:shadow-2xl lg:block"
        >
          Client Login
        </Link>

        {/* Mobile Menu Button */}
        <button className="rounded-lg p-2 transition hover:bg-gray-100 lg:hidden">
          <Menu size={28} className="text-[#00B5C8]" />
        </button>

      </div>
    </header>
  );
}
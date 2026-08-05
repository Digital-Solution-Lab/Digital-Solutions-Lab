"use client";

import Link from "next/link";
import {
  CalendarDays,
  Sparkles,
  ArrowRight,
  Lightbulb,
} from "lucide-react";

export default function WelcomeBanner() {
  const today = new Date().toLocaleDateString("en-ZA", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#00B5C8] via-cyan-500 to-sky-600 p-10 shadow-2xl">

      {/* Decorative Background Circles */}
      <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10"></div>
      <div className="absolute -bottom-20 left-1/2 h-80 w-80 rounded-full bg-white/5"></div>

      <div className="relative z-10 flex flex-col justify-between gap-10 xl:flex-row xl:items-center">

        {/* Left Side */}
        <div className="max-w-4xl">

          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/20 px-5 py-2 text-sm font-semibold text-white backdrop-blur">

            <Sparkles size={18} />

            Innovation Starts Here

          </div>

          <h1 className="text-5xl font-extrabold leading-tight text-white xl:text-6xl">

            Afrishore
            <br />
            Digital Solutions Lab

          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-white/90">

            <strong>Turning Problems into Digital Products.</strong>

            <br />
            Empowering Afrishore employees to transform ideas into innovative
            digital products, intelligent automation, AI-powered solutions,
            and business improvements that create measurable impact across
            the organisation.

          </p>

          {/* Buttons */}

          <div className="mt-10 flex flex-wrap gap-4">

            <Link
              href="/ideas"
              className="flex items-center gap-2 rounded-2xl bg-white px-7 py-4 font-semibold text-[#00B5C8] shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
            >
              <Lightbulb size={20} />

              Submit an Idea

            </Link>

            <Link
              href="/projects"
              className="flex items-center gap-2 rounded-2xl border-2 border-white px-7 py-4 font-semibold text-white transition duration-300 hover:bg-white hover:text-[#00B5C8]"
            >
              View Projects

              <ArrowRight size={20} />

            </Link>

          </div>

        </div>

        {/* Right Side */}

        <div className="w-full max-w-sm rounded-3xl bg-white/15 p-8 backdrop-blur-md">

          <div className="flex items-center gap-4">

            <div className="rounded-2xl bg-white/20 p-4">

              <CalendarDays size={30} />

            </div>

            <div>

              <p className="text-sm uppercase tracking-widest text-white/80">

                Today's Date

              </p>

              <h3 className="text-xl font-bold text-white">

                {today}

              </h3>

            </div>

          </div>

          <hr className="my-8 border-white/20" />

          <div className="space-y-5">

            <div className="flex items-center justify-between">

              <span className="text-white/80">
                Employees
              </span>

              <strong className="text-xl">
                650
              </strong>

            </div>

            <div className="flex items-center justify-between">

              <span className="text-white/80">
                Ideas Submitted
              </span>

              <strong className="text-xl">
                0
              </strong>

            </div>

            <div className="flex items-center justify-between">

              <span className="text-white/80">
                Active Projects
              </span>

              <strong className="text-xl">
                0
              </strong>

            </div>

            <div className="flex items-center justify-between">

              <span className="text-white/80">
                AI Solutions
              </span>

              <strong className="text-xl">
                0
              </strong>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
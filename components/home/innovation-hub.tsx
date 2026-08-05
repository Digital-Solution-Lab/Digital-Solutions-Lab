"use client";

import Link from "next/link";
import { Lightbulb, Trophy, Bot, Cog } from "lucide-react";
import { motion } from "framer-motion";

const modules = [
  {
    title: "Ideas Portal",
    description: "Submit, vote on and track innovative ideas.",
    href: "/ideas",
    icon: Lightbulb,
  },
  {
    title: "Innovation Challenges",
    description: "Participate in company innovation competitions.",
    href: "/challenges",
    icon: Trophy,
  },
  {
    title: "AI Solutions",
    description: "Discover AI-powered business tools.",
    href: "/ai-solutions",
    icon: Bot,
  },
  {
    title: "BPO Automation",
    description: "Automate workflows and business processes.",
    href: "/automation",
    icon: Cog,
  },
];

export default function InnovationHub() {
  return (
    <section className="bg-[#F4F6F8] py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">
          <h2 className="text-5xl font-extrabold text-gray-900">
            Innovation Hub
          </h2>

          <p className="mt-4 text-xl text-gray-600">
            Build, collaborate and transform ideas into digital products.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">

          {modules.map((module, index) => {
            const Icon = module.icon;

            return (
              <motion.div
                key={module.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >
                <Link href={module.href}>
                  <div className="group rounded-3xl bg-white p-10 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(0,181,200,0.35)]">

                    <Icon
                      size={55}
                      className="mb-6 text-[#00B5C8]"
                    />

                    <h3 className="text-3xl font-bold">
                      {module.title}
                    </h3>

                    <p className="mt-4 text-gray-600">
                      {module.description}
                    </p>

                    <button className="mt-8 rounded-xl bg-[#00B5C8] px-6 py-3 font-semibold text-white transition hover:bg-[#0099AA]">
                      Open Module
                    </button>

                  </div>
                </Link>
              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
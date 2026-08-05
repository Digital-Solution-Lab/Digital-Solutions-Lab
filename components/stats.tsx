"use client";

import { motion } from "framer-motion";

const stats = [
  {
    number: "150+",
    title: "Ideas Submitted",
  },
  {
    number: "28",
    title: "Active Projects",
  },
  {
    number: "500+",
    title: "Employees",
  },
  {
    number: "40",
    title: "Digital Solutions",
  },
];

export default function Stats() {
  return (
    <section className="bg-white py-24">

      <div className="mx-auto max-w-7xl px-8">

        <h2 className="mb-16 text-center text-5xl font-bold text-gray-900">
          Innovation by the Numbers
        </h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="rounded-3xl bg-[#F4F6F8] p-10 text-center shadow-lg transition hover:-translate-y-2 hover:shadow-2xl"
            >
              <h3 className="text-5xl font-extrabold text-[#00B5C8]">
                {stat.number}
              </h3>

              <p className="mt-4 text-lg text-gray-600">
                {stat.title}
              </p>
            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}
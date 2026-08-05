"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const applications = [
  {
    title: "Afrishore Apparel",
    description:
      "Corporate apparel, uniforms, branded merchandise and company clothing.",
    image: "/images/apparel.png",
    href: "/apparel",
  },
  {
    title: "SkillUp",
    description:
      "Training programmes, certifications, career development and learning resources.",
    image: "/images/skillup.png",
    href: "/skillup",
  },
  {
    title: "Ideas Portal",
    description:
      "Submit innovative ideas, collaborate with colleagues and track progress.",
    image: "/images/ideas.png",
    href: "/ideas",
  },
  {
    title: "Wellness Corner",
    description:
      "Employee wellness, wellbeing initiatives, events and support resources.",
    image: "/images/wellness.png",
    href: "/wellness",
  },
];

export default function Applications() {
  return (
    <section className="bg-[#F4F6F8] py-24">
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <h2 className="text-5xl font-extrabold text-gray-900">
            Explore Our Solutions
          </h2>

          <p className="mt-5 text-xl text-gray-600">
            Discover the platforms powering innovation across Afrishore.
          </p>
        </motion.div>

        {/* Cards */}

        <div className="grid gap-10 md:grid-cols-2">

          {applications.map((app, index) => (

            <motion.div
              key={app.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
            >

              <Link href={app.href}>

                <div className="group overflow-hidden rounded-3xl bg-white shadow-xl transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_25px_70px_rgba(0,181,200,0.30)]">

                  {/* Image */}

                  <div className="relative h-72 overflow-hidden">

                    <Image
                      src={app.image}
                      alt={app.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      priority={index < 2}
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                  </div>

                  {/* Content */}

                  <div className="p-8">

                    <h3 className="text-3xl font-bold text-[#00B5C8]">
                      {app.title}
                    </h3>

                    <p className="mt-4 leading-7 text-gray-600">
                      {app.description}
                    </p>

                    <div className="mt-8 flex items-center font-semibold text-[#00B5C8]">

                      Open Module

                      <ArrowRight
                        size={20}
                        className="ml-2 transition-transform duration-300 group-hover:translate-x-2"
                      />

                    </div>

                  </div>

                </div>

              </Link>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}
"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">

      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/hero.png')",
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/35 to-black/20" />

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-20 mx-auto max-w-5xl px-6 text-center"
      >

        <h1 className="text-6xl font-extrabold leading-tight text-white md:text-8xl">

          Digital Solutions Lab

        </h1>

        <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-white/90">

          Turning Problems Into Products through Innovation,
          Artificial Intelligence and Digital Transformation.

        </p>

        <div className="mt-12 flex flex-wrap justify-center gap-6">

          <button className="rounded-xl bg-[#00B5C8] px-10 py-5 text-lg font-bold text-white shadow-2xl transition hover:-translate-y-2 hover:scale-105 hover:bg-[#0099AA]">

            Start Your Journey →

          </button>

          <button className="rounded-xl border-2 border-white px-10 py-5 text-lg font-bold text-white transition hover:bg-white hover:text-black">

            Learn More

          </button>

        </div>

      </motion.div>

    </section>
  );
}
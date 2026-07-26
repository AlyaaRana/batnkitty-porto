"use client";

import { motion } from "framer-motion";
import { tech } from "@/data/tech";

export default function TechMarquee() {
  return (
    <section className="relative overflow-hidden bg-[#050505] py-28">
      <div className="mx-auto mb-14 max-w-7xl px-8 text-center">
        <p className="uppercase tracking-[0.4em] text-neutral-500">Tech Stack</p>
        <h2 className="mt-5 text-4xl font-bold text-white sm:text-6xl">
          Technologies shaping premium digital products.
        </h2>
      </div>

      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, ease: "linear", duration: 24 }}
        className="flex whitespace-nowrap"
      >
        {[...tech, ...tech].map((item, index) => (
          <div
            key={`${item}-${index}`}
            className="mx-4 rounded-full border border-white/10 bg-white/5 px-7 py-4 text-lg font-medium text-white/90 backdrop-blur-xl transition hover:-translate-y-1 hover:border-violet-400/50 hover:bg-violet-500/10"
          >
            {item}
          </div>
        ))}
      </motion.div>

      <div className="pointer-events-none absolute left-0 top-0 z-20 h-full w-40 bg-gradient-to-r from-[#050505] to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 z-20 h-full w-40 bg-gradient-to-l from-[#050505] to-transparent" />
    </section>
  );
}
"use client";

import { motion } from "framer-motion";
import StatsCard from "./StatsCard";

const stats = [
  {
    end: 15,
    title: "Projects",
    description: "Academic and personal projects completed.",
  },
  {
    end: 4,
    title: "Core Services",
    description: "UI/UX, Web, Mobile, AI Integration.",
  },
  {
    end: 12,
    title: "Technologies",
    description: "Modern tools used in development.",
  },
  {
    end: 100,
    suffix: "%",
    title: "Commitment",
    description: "Focused on delivering quality work.",
  },
];

export default function Stats() {
  return (
    <section className="bg-[#050505] py-36">

      <div className="mx-auto max-w-7xl px-8">

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="uppercase tracking-[0.35em] text-neutral-500"
        >
          Impact
        </motion.p>

        <motion.h2
          initial={{
            opacity:0,
            y:30
          }}
          whileInView={{
            opacity:1,
            y:0
          }}
          className="mt-6 text-6xl font-bold text-white"
        >
          Numbers That Matter
        </motion.h2>

        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {stats.map((item) => (
            <StatsCard
              key={item.title}
              {...item}
            />
          ))}

        </div>

      </div>

    </section>
  );
}
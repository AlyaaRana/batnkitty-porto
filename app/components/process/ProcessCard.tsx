"use client";

import { motion } from "framer-motion";

interface Props {
  number: string;
  title: string;
  description: string;
}

export default function ProcessCard({
  number,
  title,
  description,
}: Props) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 60,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 0.7,
      }}
      className="group overflow-hidden rounded-[28px] border border-white/10 bg-white/5 p-8 shadow-[0_20px_80px_rgba(255,255,255,0.05)] transition duration-500 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-white/10"
    >
      <span className="text-7xl font-bold text-white/10">
        {number}
      </span>

      <h3 className="mt-6 text-3xl font-semibold">
        {title}
      </h3>

      <p className="mt-5 leading-8 text-neutral-400">
        {description}
      </p>
    </motion.div>
  );
}
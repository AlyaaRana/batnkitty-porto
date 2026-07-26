"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type Props = {
  title: string;
  category: string;
  image: string;
  tech: string[];
};

export default function PortoCard({
  title,
  category,
  image,
  tech,
}: Props) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ duration: 0.35 }}
      className="group relative h-[500px] overflow-hidden rounded-[32px] border border-white/10 bg-white/5 shadow-[0_30px_120px_rgba(0,0,0,0.3)]"
    >
      <motion.img
        whileHover={{ scale: 1.08 }}
        transition={{ duration: 0.6 }}
        src={image}
        alt={title}
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-violet-500/10 via-transparent to-cyan-400/10 opacity-0 transition duration-500 group-hover:opacity-100" />

      <div className="absolute bottom-0 w-full p-8">
        <p className="text-sm uppercase tracking-[0.3em] text-neutral-300">{category}</p>
        <h3 className="mt-3 text-3xl font-bold text-white">{title}</h3>

        <div className="mt-6 flex flex-wrap gap-2">
          {tech.map((item) => (
            <span key={item} className="rounded-full border border-white/20 bg-black/30 px-4 py-2 text-sm text-white/80">
              {item}
            </span>
          ))}
        </div>

        <button className="mt-8 inline-flex items-center gap-3 font-medium text-white transition group-hover:text-violet-300">
          View Project
          <ArrowUpRight className="transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
        </button>
      </div>
    </motion.div>
  );
}
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type ServiceCardProps = {
  title: string;
  description: string;
  image: string;
  badge: string;
  accent: string;
  index: number;
};

export default function ServiceCard({
  title,
  description,
  image,
  badge,
  accent,
  index,
}: ServiceCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.55 }}
      whileHover={{ y: -10, scale: 1.015 }}
      className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 shadow-[0_30px_120px_rgba(0,0,0,0.28)]"
    >
      <img src={image} alt={title} className="h-56 w-full object-cover transition duration-700 group-hover:scale-105" />
      <div className={`absolute inset-0 bg-gradient-to-t ${accent}`} />
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

      <div className="relative p-7">
        <div className="flex items-center justify-between">
          <span className="rounded-full border border-white/15 bg-black/30 px-3 py-1 text-xs uppercase tracking-[0.35em] text-neutral-300">
            {badge}
          </span>
          <ArrowUpRight className="transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
        </div>

        <h3 className="mt-6 text-2xl font-semibold text-white">{title}</h3>
        <p className="mt-4 text-sm leading-7 text-neutral-400">{description}</p>
      </div>
    </motion.article>
  );
}

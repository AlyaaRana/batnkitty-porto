"use client";

import { motion } from "framer-motion";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

interface Props {
  end: number;
  suffix?: string;
  title: string;
  description: string;
}

export default function StatsCard({
  end,
  suffix = "+",
  title,
  description,
}: Props) {
  const { ref, inView } = useInView({
    triggerOnce: true,
  });

  return (
    <motion.div
      ref={ref}
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ duration: 0.3 }}
      className="rounded-[28px] border border-white/10 bg-gradient-to-br from-white/8 to-transparent p-10 backdrop-blur-xl shadow-[0_20px_70px_rgba(0,0,0,0.25)] transition hover:border-violet-400/50"
    >
      <h2 className="text-5xl font-bold text-violet-400 sm:text-6xl">
        {inView && (
          <CountUp end={end} duration={2.2} />
        )}
        {suffix}
      </h2>

      <h3 className="mt-6 text-2xl font-semibold text-white">{title}</h3>
      <p className="mt-4 leading-7 text-neutral-400">{description}</p>
    </motion.div>
  );
}
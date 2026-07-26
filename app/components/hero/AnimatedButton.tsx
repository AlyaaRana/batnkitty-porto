"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function AnimatedButton() {
  return (
    <motion.button
      whileHover={{
        scale: 1.05,
      }}
      whileTap={{
        scale: 0.95,
      }}
      className="group mt-10 flex items-center gap-4 rounded-full border border-white px-8 py-4 transition hover:bg-white hover:text-black"
    >
      Explore

      <ArrowRight
        size={18}
        className="transition-transform duration-300 group-hover:translate-x-2"
      />
    </motion.button>
  );
}
"use client";

import { motion } from "framer-motion";

export default function HeroBackground() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
      className="absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(139,92,246,0.18),_transparent_35%),radial-gradient(circle_at_80%_20%,_rgba(56,189,248,0.16),_transparent_30%),linear-gradient(135deg,_#030303_0%,_#06060a_40%,_#020202_100%)]" />

      <motion.div
        animate={{ x: [0, -60, 0], y: [0, 28, 0], scale: [1, 1.08, 1] }}
        transition={{ repeat: Infinity, duration: 16, ease: "easeInOut" }}
        className="absolute left-1/2 top-14 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-violet-500/20 blur-[120px]"
      />

      <motion.div
        animate={{ x: [-30, 44, -30], y: [0, -36, 0], scale: [1, 1.05, 1] }}
        transition={{ repeat: Infinity, duration: 18, ease: "easeInOut" }}
        className="absolute right-12 top-24 h-72 w-72 rounded-full bg-cyan-400/15 blur-[110px]"
      />

      <motion.div
        animate={{ x: [0, 34, 0], y: [0, 24, 0], scale: [1, 1.07, 1] }}
        transition={{ repeat: Infinity, duration: 20, ease: "easeInOut" }}
        className="absolute left-8 bottom-10 h-80 w-80 rounded-full bg-fuchsia-500/10 blur-[140px]"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/25 to-black" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:88px_88px] opacity-30" />
    </motion.div>
  );
}
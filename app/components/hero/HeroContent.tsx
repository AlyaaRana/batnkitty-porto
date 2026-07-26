"use client";

import { motion } from "framer-motion";

const scrollToContact = () => {
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
};

export default function HeroContent() {
  return (
    <div className="relative z-20 mx-auto flex max-w-6xl flex-col items-center px-8 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-8 inline-flex items-center gap-3 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-2 text-sm text-violet-200 backdrop-blur-xl"
      >
        <span className="h-2 w-2 rounded-full bg-violet-400" />
        Premium software development and design for modern teams
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.1 }}
        className="text-[3.2rem] font-semibold leading-[0.95] text-white sm:text-[5rem] lg:text-[6.4rem]"
      >
        We build bold digital experiences for <span className="text-violet-400">BATNKITTY</span>.
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="mt-6 max-w-3xl text-base leading-8 text-neutral-400 sm:text-lg"
      >
        From high-converting web products and mobile apps to AI integrations and polished UI/UX systems, we shape products that feel premium from the first click.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.3 }}
        className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
      >
        <button
          onClick={scrollToContact}
          className="rounded-full bg-violet-500 px-8 py-4 text-sm font-semibold text-white transition hover:bg-violet-400"
        >
          Start a Project
        </button>
        <a
          href="#projects"
          className="rounded-full border border-white/20 bg-white/5 px-8 py-4 text-sm font-semibold text-white transition hover:border-violet-400 hover:bg-white/10"
        >
          See Projects
        </a>
      </motion.div>

      {/* <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.45 }}
        className="mt-16 flex flex-col items-center gap-3 text-sm text-neutral-500"
      >
        <span>Scroll down</span>
        <span className="h-10 w-6 rounded-full border border-white/20" />
        <span>to explore our work</span>
      </motion.div> */}
    </div>
  );
}

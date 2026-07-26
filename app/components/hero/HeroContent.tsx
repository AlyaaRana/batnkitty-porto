"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const scrollToContact = () => {
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
};

const typingWords = [
  "Digital Experiences.",
  "Web Platforms.",
  "Mobile Apps.",
  "AI Integrations.",
];

export default function HeroContent() {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);

  useEffect(() => {
    const i = loopNum % typingWords.length;
    const fullText = typingWords[i];
    let typingTimer: NodeJS.Timeout;

    if (isDeleting) {
      typingTimer = setTimeout(() => {
        setText(fullText.substring(0, text.length - 1));
      }, 50); 
    } else {
      typingTimer = setTimeout(() => {
        setText(fullText.substring(0, text.length + 1));
      }, 100); 
    }

    if (!isDeleting && text === fullText) {
      typingTimer = setTimeout(() => setIsDeleting(true), 2000); 
    } else if (isDeleting && text === "") {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
    }

    return () => clearTimeout(typingTimer);
  }, [text, isDeleting, loopNum]);

  return (
    <div className="relative z-20 mx-auto flex max-w-6xl flex-col items-center px-8 pt-48 lg:pt-56 text-center">
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mb-8 inline-flex items-center gap-3 rounded-full border border-violet-500/30 bg-violet-500/10 px-5 py-2 text-sm text-violet-300 backdrop-blur-md"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75"></span>
          <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-500"></span>
        </span>
        <span className="font-semibold text-white">BATNKITTY</span>
        <span className="text-violet-500/50">|</span>
        <span>Premium Digital Agency</span>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.1, ease: "easeOut" }}
        className="text-[3.2rem] font-bold leading-[1.1] tracking-tight text-white sm:text-[5rem] lg:text-[6.4rem] min-h-[120px] sm:min-h-[180px] lg:min-h-[220px]"
      >
        We engineer bold <br className="hidden md:block" />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400">
          {text}
        </span>
        <span className="animate-pulse text-violet-400">|</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
        className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-400 sm:text-lg"
      >
        Translating complex ideas into high-converting solutions. We build software that scales and feels premium from the very first click.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
        className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
      >
        <button
          onClick={scrollToContact}
          className="group relative overflow-hidden rounded-full bg-violet-600 px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-violet-500 hover:shadow-[0_0_30px_rgba(139,92,246,0.3)]"
        >
          <span className="relative z-10">Start a Project</span>
        </button>
        <a
          href="#portfolio"
          className="group rounded-full border border-white/10 bg-white/5 px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-white/10"
        >
          View Portfolio
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="mt-24 flex flex-col items-center gap-4 text-xs font-medium uppercase tracking-widest text-neutral-500"
      >
        <span>Scroll to explore</span>
        <div className="flex h-14 w-8 justify-center rounded-full border border-white/20 p-2">
          <motion.div
            animate={{ y: [0, 24, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="h-2 w-2 rounded-full bg-violet-400"
          />
        </div>
      </motion.div>
      
    </div>
  );
}
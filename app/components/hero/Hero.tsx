"use client";

import HeroBackground from "./HeroBackground";
import HeroContent from "./HeroContent";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative flex h-screen items-center overflow-hidden bg-black text-white">

      <HeroBackground/>

      <HeroContent/>

      {/* <motion.div
        animate={{
          y:[0,15,0]
        }}
        transition={{
          repeat:Infinity,
          duration:2
        }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center">

          <span className="mb-3 text-xs tracking-[0.4em]">
            SCROLL
          </span>

          <div className="h-12 w-[1px] bg-white"/>

        </div>

      </motion.div> */}

    </section>
  );
}
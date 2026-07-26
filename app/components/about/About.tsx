"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="relative bg-black py-40 text-white overflow-hidden"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-20 px-8 lg:grid-cols-2">

        {/* Left */}

        <motion.div
          initial={{
            opacity: 0,
            x: -80,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: .8,
          }}
        >

          <span className="tracking-[0.3em] uppercase text-neutral-400">
            About Us
          </span>

          <h2 className="mt-8 text-6xl font-bold leading-tight">
            We Build
            <br />
            Software
            <br />
            Products.
          </h2>

          <p className="mt-10 text-neutral-400 leading-8 max-w-xl">
            We create software solutions that power growth, streamline
            operations, and deliver high-quality user experiences.
            From web apps to custom platforms, our team helps turn
            ideas into reliable digital products.
          </p>

          <button className="mt-12 rounded-full border border-white px-8 py-4 transition hover:bg-white hover:text-black">
            Learn More
          </button>

        </motion.div>

        {/* Right */}

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.96,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
          }}
          className="overflow-hidden rounded-[30px]"
        >
          <img
            src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1200&q=80"
            alt="Software development planning"
            className="h-[650px] w-full object-cover transition duration-700 hover:scale-105"
          />
        </motion.div>

      </div>
    </section>
  );
}
"use client";

import { motion } from "framer-motion";
import ProjectCard from "./PortfolioCard";
import { projects } from "@/data/porto";

export default function Porto() {
  return (
    <section
      id="projects"
      className="bg-black py-36 text-white"
    >
      <div className="mx-auto max-w-7xl px-8">

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="uppercase tracking-[0.35em] text-neutral-500"
        >
          Featured Projects
        </motion.p>

        <motion.h2
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          className="mt-6 text-6xl font-bold"
        >
          Selected Work
        </motion.h2>

        <div className="mt-20 grid gap-8 md:grid-cols-2">

          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{
                opacity: 0,
                y: 60,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.15,
              }}
            >
              <ProjectCard {...project} />
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}
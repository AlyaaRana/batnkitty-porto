"use client";

import { motion } from "framer-motion";
import {
  Palette,
  Globe,
  Smartphone,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    icon: <Palette size={34} />,
    title: "UI/UX Design",
    description:
      "Modern interfaces, wireframes, design systems, and interactive prototypes built with Figma.",
  },
  {
    icon: <Globe size={34} />,
    title: "Web Development",
    description:
      "Fast, responsive websites built with React, Next.js, Laravel, and modern technologies.",
  },
  {
    icon: <Smartphone size={34} />,
    title: "Mobile Development",
    description:
      "Cross-platform Flutter applications with Firebase, REST APIs, and clean architecture.",
  },
  {
    icon: <Sparkles size={34} />,
    title: "AI Integration",
    description:
      "Integrate OpenAI, chatbots, automation, recommendation systems, and AI-powered features.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="bg-[#050505] py-36 text-white"
    >
      <div className="mx-auto max-w-7xl px-8">

        <motion.span
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="uppercase tracking-[0.35em] text-neutral-500"
        >
          Services
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-6 text-6xl font-bold"
        >
          What I Can Build
        </motion.h2>

        <div className="mt-20 grid gap-8 md:grid-cols-2">

          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              whileHover={{
                y: -12,
                scale: 1.02,
              }}
              className="group rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-500 hover:border-violet-500"
            >
              <div className="mb-8 flex items-center justify-between">

                <div className="rounded-2xl bg-violet-500/20 p-4 text-violet-400 transition group-hover:rotate-12">
                  {service.icon}
                </div>

                <ArrowUpRight className="transition group-hover:-translate-y-1 group-hover:translate-x-1" />
              </div>

              <h3 className="text-3xl font-semibold">
                {service.title}
              </h3>

              <p className="mt-6 leading-8 text-neutral-400">
                {service.description}
              </p>

            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}
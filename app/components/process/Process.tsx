"use client";

import { processSteps } from "@/data/process";
import { motion } from "framer-motion";

export default function Process() {
  return (
    <section className="bg-black py-40">
      <div className="mx-auto max-w-7xl px-8">
        
        <div className="grid gap-16 xl:grid-cols-[0.95fr_1.05fr] xl:items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="relative overflow-hidden rounded-[40px] bg-slate-950 shadow-[0_40px_120px_rgba(0,0,0,0.45)]"
          >
            <img
              src="https://images.unsplash.com/photo-1625838144804-300f3907c110?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Software development workflow"
              className="h-[580px] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8 rounded-3xl border border-white/10 bg-black/40 p-6 backdrop-blur-md">
              <p className="uppercase tracking-[0.3em] text-xs font-medium text-neutral-300">
                The Batnkitty Standard
              </p>
              <h3 className="mt-2 text-2xl font-semibold text-white leading-snug">
                Transforming bold ideas into flawless digital realities.
              </h3>
            </div>
          </motion.div>

          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="max-w-2xl"
            >
              <p className="uppercase tracking-[0.4em] text-sm font-semibold text-violet-400">
                Workflow
              </p>
              <h2 className="mt-4 text-4xl font-bold text-white md:text-5xl leading-tight">
                Bringing your boldest ideas out of the dark.
              </h2>
              <p className="mt-6 max-w-xl text-neutral-400 leading-relaxed">
                Our process thrives on clarity and collaboration. We navigate the complexities of software and design so you can focus entirely on leading your industry.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <button className="rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-black transition hover:bg-neutral-200">
                  Book a Free Call
                </button>
                <button className="rounded-full border border-white/20 bg-transparent px-8 py-3.5 text-sm font-semibold text-white transition hover:border-violet-400 hover:bg-white/5">
                  See Projects
                </button>
              </div>
            </motion.div>

            <div className="mt-12 space-y-4">
              {processSteps.map((item, index) => (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group flex flex-col gap-4 overflow-hidden rounded-[24px] border border-white/5 bg-white/[0.02] p-6 transition hover:border-violet-500/30 hover:bg-white/[0.04]"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white group-hover:bg-violet-500 transition-colors">
                        <span className="text-sm font-bold">{item.number}</span>
                      </div>
                      <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                    </div>
                  </div>
                  <p className="pl-14 text-sm text-neutral-400 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
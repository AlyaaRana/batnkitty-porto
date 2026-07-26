// File: app/components/about/About.tsx
"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="relative overflow-hidden bg-black py-32" id="about">
      {/* Decorative Background Glow Effect */}
      <div className="absolute left-0 top-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/10 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          
          {/* Left Column: Text Content */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="uppercase tracking-[0.4em] text-sm font-semibold text-violet-400"
            >
              Behind The Code
            </motion.p>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="mt-4 text-4xl font-bold text-white md:text-5xl leading-tight"
            >
              Small team. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-white">Massive impact.</span>
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-lg text-neutral-400 leading-relaxed"
            >
              <strong className="text-white font-medium">BATNKITTY</strong> is an independent digital agency specializing in premium web development, app creation, and UI/UX design. We believe that great software is born at the intersection of striking aesthetics and clean, efficient code.
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-4 text-lg text-neutral-400 leading-relaxed"
            >
              Operated by a dedicated duo, we cut through the corporate red tape. This means you work directly with the creators. From the first wireframe to the final deployment, we ensure a seamless, fast, and highly collaborative process.
            </motion.p>
          </div>

          {/* Right Column: Core Values Cards (Staggered Layout) */}
          <div className="grid gap-6 sm:grid-cols-2">
            
            {/* Card 1: Agile Execution */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="rounded-[24px] border border-white/10 bg-[#0a0a0a] p-8 transition-colors hover:border-violet-500/30"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-violet-500/10 text-violet-400">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white">Agile Execution</h3>
              <p className="mt-2 text-sm text-neutral-400 leading-relaxed">
                Fast turnarounds without compromising on the premium quality your brand deserves.
              </p>
            </motion.div>

            {/* Card 2: Pixel-Perfect (Posisinya diturunkan sedikit agar asimetris / estetik) */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="rounded-[24px] border border-white/10 bg-[#0a0a0a] p-8 transition-colors hover:border-violet-500/30 sm:mt-12"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-violet-500/10 text-violet-400">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white">Pixel-Perfect</h3>
              <p className="mt-2 text-sm text-neutral-400 leading-relaxed">
                Meticulous attention to detail, ensuring the final product matches the design flawlessly.
              </p>
            </motion.div>

            {/* Card 3: Transparent (Mengambil lebar penuh di layar kecil) */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="rounded-[24px] border border-white/10 bg-[#0a0a0a] p-8 transition-colors hover:border-violet-500/30 sm:col-span-2 lg:col-span-1 lg:-mt-12"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-violet-500/10 text-violet-400">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white">Transparent</h3>
              <p className="mt-2 text-sm text-neutral-400 leading-relaxed">
                Clear communication, regular updates, and a collaborative environment from day one.
              </p>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
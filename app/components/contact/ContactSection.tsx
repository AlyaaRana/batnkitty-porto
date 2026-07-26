"use client";

import { motion } from "framer-motion";
import ContactForm from "./ContactForm";

export default function ContactSection() {
  return (
    <section id="contact" className="bg-[#050505] py-36 text-white">
      <div className="mx-auto max-w-7xl px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-[32px] border border-white/10 bg-gradient-to-br from-violet-500/10 to-transparent p-8"
          >
            <p className="text-sm uppercase tracking-[0.4em] text-neutral-500">Contact</p>
            <h2 className="mt-6 text-4xl font-semibold sm:text-5xl">
              Let&apos;s build something exceptional.
            </h2>
            <p className="mt-6 text-lg leading-8 text-neutral-400">
              Whether you need a high-converting website, a polished mobile product, or AI-powered product experiences, BATNKITTY is ready to move fast with you.
            </p>
            <div className="mt-10 space-y-4 text-sm text-neutral-300">
              <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
                <p className="text-neutral-500">Preferred channel</p>
                <p className="mt-2 font-medium">WhatsApp booking flow</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
                <p className="text-neutral-500">Response time</p>
                <p className="mt-2 font-medium">Within 24 hours</p>
              </div>
            </div>
          </motion.div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}

"use client";

import { pricingPlans } from "@/data/pricing";
import { motion } from "framer-motion";

export default function Pricing() {
  return (
    <section className="bg-black py-32" id="pricing">
      <div className="mx-auto max-w-7xl px-8">
        
        <div className="text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="uppercase tracking-[0.4em] text-sm font-semibold text-violet-400"
          >
            Investment
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl font-bold text-white md:text-5xl"
          >
            Transparent pricing, premium value.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-neutral-400 leading-relaxed"
          >
            Every project is unique. These starting rates give you a baseline of our investment tiers. We tailor the final scope to fit your exact business goals.
          </motion.p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-[32px] border ${plan.popular ? "border-violet-500/30" : "border-white/10"} bg-[#0a0a0a] p-8 transition-all hover:-translate-y-2 hover:border-violet-500/50 hover:shadow-[0_0_40px_rgba(139,92,246,0.1)]`}
            >
              <div className="absolute -inset-px rounded-[32px] bg-gradient-to-b from-violet-500/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              
              <div className="relative z-10">
                {plan.popular && (
                  <span className="mb-4 inline-block rounded-full bg-violet-500/20 px-3 py-1 text-xs font-semibold text-violet-400 border border-violet-500/30">
                    Most Popular
                  </span>
                )}
                
                <h3 className="text-2xl font-bold text-white">{plan.title}</h3>
                
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold tracking-tight text-white">
                    {plan.price}
                  </span>
                </div>

                <p className="mt-2 text-xs font-medium text-violet-400 uppercase tracking-wider">
                  Est. Timeline: {plan.timeline}
                </p>
                
                <p className="mt-4 text-sm text-neutral-400 leading-relaxed">
                  {plan.description}
                </p>
                
                <ul className="mt-8 space-y-4">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <svg
                        className="mt-0.5 h-5 w-5 shrink-0 text-violet-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-sm text-neutral-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-10 mt-10">
                <button className={`w-full rounded-full py-4 text-sm font-semibold text-white transition-colors ${plan.popular ? "bg-violet-600 hover:bg-violet-500" : "bg-white/5 group-hover:bg-violet-500"}`}>
                  Discuss Project
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
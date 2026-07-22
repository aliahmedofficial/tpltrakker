"use client";

import { motion } from "framer-motion";
import { scaleIn } from "@/lib/motion";
import { stats } from "@/data/content";

export default function Statistics() {
  return (
    <section id="statistics" className="section-pad relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-grad-radial-glow" />
      <div className="container-px relative z-10 mx-auto max-w-7xl">
        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-[13px] font-semibold uppercase tracking-widest text-cyan-glow">
            By The Numbers
          </span>
          <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-tight tracking-tight text-white">
            Numbers That Define Market Leadership
          </h2>
        </motion.div>

        <div className="mt-16 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group relative overflow-hidden rounded-2xl border border-base-border bg-grad-panel p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-cyan-glow/30 hover:shadow-glow"
            >
              <div className="absolute inset-0 bg-grad-radial-glow opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold text-gradient">
                {stat.value}
              </div>
              <div className="relative mt-2 text-[12.5px] font-medium leading-snug text-white/50">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

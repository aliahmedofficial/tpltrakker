"use client";

import { motion } from "framer-motion";
import { industries } from "@/data/content";

export default function ClientLogos() {
  const loopItems = [...industries, ...industries];

  return (
    <section id="clients" className="relative overflow-hidden py-14">
      <div className="container-px mx-auto max-w-7xl">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 text-center text-[13px] font-semibold uppercase tracking-widest text-white/35"
        >
          Powering Operations for Pakistan&apos;s Largest Enterprises
        </motion.p>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-base-black to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-base-black to-transparent" />
        <div className="flex w-max animate-marquee gap-4">
          {loopItems.map((name, i) => (
            <div
              key={`${name}-${i}`}
              className="glass flex h-16 w-44 shrink-0 items-center justify-center rounded-xl px-6"
            >
              <span className="text-[13px] font-semibold tracking-wide text-white/50">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";
import { fadeUp } from "@/lib/motion";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-32"
    >
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(6,182,212,0.14),transparent_45%),radial-gradient(circle_at_80%_30%,rgba(59,130,246,0.14),transparent_45%),radial-gradient(circle_at_50%_90%,rgba(29,78,216,0.12),transparent_50%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,black,transparent)]" />
        <motion.div
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-cyan-glow/10 blur-[140px]"
        />
      </div>

      <div className="container-px relative z-10 mx-auto w-full max-w-7xl">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="glass mx-auto mb-8 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[13px] font-medium text-white/70"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-glow shadow-glow" />
            Pakistan&apos;s #1 Telematics &amp; IoT Ecosystem
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="font-display text-[clamp(2.4rem,6vw,4.75rem)] font-semibold leading-[1.05] tracking-tight text-white"
          >
            Pakistan&apos;s Leading{" "}
            <span className="text-gradient">Tracking &amp; IoT</span>{" "}
            Ecosystem
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="mx-auto mt-6 max-w-2xl text-balance text-[17px] leading-relaxed text-white/55"
          >
            25 years of expertise enabling smarter operations — connected car
            intelligence, industrial IoT, AI-powered analytics and video
            surveillance, unified into one platform trusted by Pakistan&apos;s
            largest enterprises.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <a
              href="https://www.tpltrakker.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 rounded-xl bg-grad-primary px-7 py-3.5 text-[14px] font-semibold text-white shadow-glow-lg transition-transform duration-200 hover:scale-[1.03]"
            >
              Talk to Sales
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#solutions"
              className="glass flex items-center gap-2 rounded-xl px-7 py-3.5 text-[14px] font-semibold text-white/85 transition-colors hover:bg-white/10"
            >
              <PlayCircle className="h-4 w-4" />
              Explore Solutions
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={4}
            className="mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4"
          >
            {[
              ["25", "Years of Expertise"],
              ["42%", "Market Share"],
              ["130K+", "Vehicles Monitored"],
              ["A+", "PACRA Rating"],
            ].map(([value, label]) => (
              <div key={label} className="text-center">
                <div className="font-display text-2xl font-bold text-white sm:text-3xl">
                  {value}
                </div>
                <div className="mt-1 text-[12px] font-medium text-white/45">
                  {label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

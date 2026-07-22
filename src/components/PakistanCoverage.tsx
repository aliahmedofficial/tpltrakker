"use client";

import { motion } from "framer-motion";
import {
  Smartphone,
  Globe,
  Headset,
  MessageCircle,
  Users,
  Building,
} from "lucide-react";
import { coverageFeatures, coverageStats } from "@/data/content";

const icons = [Smartphone, Globe, Headset, MessageCircle, Users, Building];

export default function PakistanCoverage() {
  return (
    <section id="coverage" className="section-pad relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-grad-radial-glow opacity-40" />
      <div className="container-px relative z-10 mx-auto max-w-7xl">
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          {/* Left: narrative + map visual */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-[13px] font-semibold uppercase tracking-widest text-cyan-glow">
              Geographical Presence
            </span>
            <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-tight tracking-tight text-white">
              Nationwide Coverage. Seamless Connectivity.
              <br />
              Continuous Support.
            </h2>
            <p className="mt-5 text-[15.5px] leading-relaxed text-white/55">
              Comprehensive coverage across Pakistan — from installation and
              tracking in every major city to a 24/7 multilingual support
              network that keeps you connected wherever you operate.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-4">
              {coverageStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-base-border bg-grad-panel p-4 text-center"
                >
                  <div className="font-display text-2xl font-bold text-gradient">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-[11px] font-medium text-white/45">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Simple radar map visual */}
            <div className="relative mt-10 flex h-56 items-center justify-center">
              {[1, 2, 3].map((ring) => (
                <motion.div
                  key={ring}
                  animate={{ scale: [1, 1.6], opacity: [0.5, 0] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: ring * 0.7,
                    ease: "easeOut",
                  }}
                  className="absolute h-24 w-24 rounded-full border border-cyan-glow/40"
                />
              ))}
              <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-grad-primary shadow-glow-lg">
                <Globe className="h-7 w-7 text-white" />
              </div>
            </div>
          </motion.div>

          {/* Right: feature grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            {coverageFeatures.map((feature, i) => {
              const Icon = icons[i];
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="rounded-2xl border border-base-border bg-grad-panel p-6 transition-all duration-300 hover:border-cyan-glow/30 hover:shadow-glow"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 text-cyan-glow ring-1 ring-white/10">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-[14.5px] font-semibold text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-white/50">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

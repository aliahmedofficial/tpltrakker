"use client";

import { motion } from "framer-motion";
import { Car, Cpu, Sparkles, Video } from "lucide-react";

const families = [
  {
    icon: Car,
    title: "Tracking Solutions",
    copy: "Car, bike, personal and pet tracking — five products, one unified platform.",
    tag: "5 Products",
  },
  {
    icon: Cpu,
    title: "Industrial IoT",
    copy: "Fuel, fleet, cold chain, agriculture and building automation, engineered for scale.",
    tag: "20 Products",
  },
  {
    icon: Sparkles,
    title: "AI Solutions",
    copy: "Computer vision, agentic AI and enterprise decision intelligence.",
    tag: "13 Products",
  },
  {
    icon: Video,
    title: "Video Surveillance",
    copy: "AI-powered dashcams, body cams and citywide traffic intelligence.",
    tag: "6 Products",
  },
];

export default function ProductShowcase() {
  return (
    <section id="product-showcase" className="section-pad relative">
      <div className="container-px mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="text-[13px] font-semibold uppercase tracking-widest text-cyan-glow">
            Product Overview
          </span>
          <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-tight tracking-tight text-white">
            One Ecosystem. Every Product Family.
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-white/55">
            44+ products spanning tracking, industrial IoT, AI and video
            surveillance — engineered as one connected ecosystem rather than
            disconnected point solutions.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {families.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-2xl border border-base-border bg-grad-panel p-8"
              >
                <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(34,211,238,0.06),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-grad-primary shadow-glow">
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <span className="glass rounded-full px-3.5 py-1.5 text-[11.5px] font-semibold text-cyan-glow">
                    {f.tag}
                  </span>
                </div>
                <h3 className="relative mt-6 font-display text-2xl font-semibold text-white">
                  {f.title}
                </h3>
                <p className="relative mt-3 text-[14px] leading-relaxed text-white/55">
                  {f.copy}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

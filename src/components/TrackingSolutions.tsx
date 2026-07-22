"use client";

import { motion } from "framer-motion";
import {
  Car,
  Bike,
  MapPinned,
  PawPrint,
  Tag,
  ArrowUpRight,
} from "lucide-react";
import { trackingSolutions } from "@/data/content";

const icons: Record<string, any> = {
  "Car Tracking": Car,
  "Bike Tracking": Bike,
  "TPL Locator": MapPinned,
  "Pet Tracker": PawPrint,
  "Trakker Tag": Tag,
};

export default function TrackingSolutions() {
  return (
    <section id="solutions" className="section-pad relative">
      <div id="tracking" className="pointer-events-none absolute -top-24" />
      <div className="container-px mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="text-[13px] font-semibold uppercase tracking-widest text-cyan-glow">
            Tracking Solutions
          </span>
          <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-tight tracking-tight text-white">
            Peace of Mind, For Everything You Track
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-white/55">
            Complete peace of mind with advanced tracking solutions for cars,
            bikes, fleets, pets, personal belongings, and the people who
            matter most.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {trackingSolutions.map((item, i) => {
            const Icon = icons[item.name] ?? Tag;
            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-base-border bg-grad-panel p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan-glow/30 hover:shadow-glow"
              >
                <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-cyan-glow/10 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-cyan-glow ring-1 ring-white/10 transition-colors duration-300 group-hover:bg-grad-primary group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="relative mt-6 font-display text-[16px] font-semibold text-white">
                  {item.name}
                </h3>
                <span className="relative mt-1.5 text-[12px] font-medium text-white/40">
                  {item.tag}
                </span>
                <a
                  href="#cta"
                  className="relative mt-6 flex items-center gap-1.5 text-[13px] font-semibold text-cyan-glow transition-transform duration-200 group-hover:translate-x-1"
                >
                  View Solution
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

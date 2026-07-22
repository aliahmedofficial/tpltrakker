"use client";

import { motion } from "framer-motion";
import { Car, MapPin, Cpu, CheckCircle2 } from "lucide-react";
import {
  companyPillars,
  companyGroup,
  corporateStructure,
} from "@/data/content";

const icons = [Car, MapPin, Cpu];

export default function CompanyOverview() {
  return (
    <section id="overview" className="section-pad relative">
      <div className="container-px mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="text-[13px] font-semibold uppercase tracking-widest text-cyan-glow">
            Company Overview
          </span>
          <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-tight tracking-tight text-white">
            Industry Leader in Tracking &amp; IoT for 25 Years
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-white/55">
            {companyGroup.description} TPL Trakker (PSX: TPLT) is the market
            leader across Connected Car, Digital Mapping &amp; Location
            Services, and Industrial IoT — backed by deep in-house engineering
            expertise and years of proprietary fleet data.
          </p>
        </motion.div>

        {/* Group highlights strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-12 flex flex-wrap justify-center gap-3"
        >
          {companyGroup.highlights.map((h) => (
            <div
              key={h}
              className="glass flex items-center gap-2 rounded-full px-4 py-2 text-[12.5px] font-medium text-white/70"
            >
              <CheckCircle2 className="h-3.5 w-3.5 text-cyan-glow" />
              {h}
            </div>
          ))}
        </motion.div>

        {/* Three Pillars */}
        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {companyPillars.map((pillar, i) => {
            const Icon = icons[i];
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-2xl border border-base-border bg-grad-panel p-7 transition-all duration-300 hover:border-cyan-glow/30"
              >
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-cyan-glow/10 blur-3xl transition-opacity duration-500 group-hover:opacity-100 opacity-0" />
                <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-grad-primary shadow-glow">
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="relative mt-6 font-display text-xl font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="relative mt-3 text-[14px] leading-relaxed text-white/50">
                  {pillar.description}
                </p>
                <ul className="relative mt-5 space-y-2.5 border-t border-white/10 pt-5">
                  {pillar.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2.5 text-[13.5px] text-white/65"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-glow" />
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        {/* Corporate structure */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="mt-16 rounded-2xl border border-base-border bg-grad-panel p-8"
        >
          <h3 className="font-display text-lg font-semibold text-white">
            Corporate Structure
          </h3>
          <p className="mt-2 max-w-2xl text-[13.5px] text-white/50">
            TPL Trakker operates alongside a focused group of specialist
            entities, including a GCC partnership with the Gargash Group
            through Trakker Middle East.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {corporateStructure.map((entity) => (
              <div
                key={entity.name}
                className="rounded-xl border border-white/10 bg-white/[0.02] p-5 transition-colors hover:border-cyan-glow/30"
              >
                <div className="font-display text-[15px] font-semibold text-white">
                  {entity.name}
                </div>
                <div className="mt-1.5 text-[12px] font-medium text-cyan-glow/80">
                  {entity.tag}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

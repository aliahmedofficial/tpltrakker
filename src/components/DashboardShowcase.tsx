"use client";

import { motion } from "framer-motion";
import { LayoutDashboard, Gauge, MapPin, TrendingUp, Fuel } from "lucide-react";
import { dashboards } from "@/data/content";

export default function DashboardShowcase() {
  return (
    <section id="dashboards" className="section-pad relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-grad-radial-glow opacity-50" />
      <div className="container-px relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="text-[13px] font-semibold uppercase tracking-widest text-cyan-glow">
            Dashboard Overview
          </span>
          <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-tight tracking-tight text-white">
            Platform Flexibility — Core to Premium
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-white/55">
            Scalable from core to premium features, giving every customer a
            command center sized to their operation.
          </p>
        </motion.div>

        {/* Mock dashboard visual */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="glass relative mx-auto mt-16 max-w-5xl overflow-hidden rounded-2xl p-1.5 shadow-panel"
        >
          <div className="rounded-xl bg-base-charcoal p-6">
            <div className="flex items-center gap-2 border-b border-white/10 pb-4">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-400/60" />
              <span className="ml-3 text-[12px] font-medium text-white/40">
                Fleetview Command Center
              </span>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 md:col-span-2 md:row-span-2">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-medium text-white/50">
                    Live Vehicle Map
                  </span>
                  <MapPin className="h-4 w-4 text-cyan-glow" />
                </div>
                <div className="relative mt-3 h-48 overflow-hidden rounded-lg bg-[linear-gradient(rgba(34,211,238,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.06)_1px,transparent_1px)] bg-[size:20px_20px] md:h-64">
                  {[
                    ["20%", "30%"],
                    ["55%", "60%"],
                    ["75%", "25%"],
                    ["35%", "70%"],
                    ["65%", "45%"],
                  ].map(([top, left], i) => (
                    <motion.span
                      key={i}
                      animate={{ opacity: [0.4, 1, 0.4] }}
                      transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.3 }}
                      className="absolute h-2.5 w-2.5 rounded-full bg-cyan-glow shadow-glow"
                      style={{ top, left }}
                    />
                  ))}
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-medium text-white/50">
                    Active Fleet
                  </span>
                  <Gauge className="h-4 w-4 text-cyan-glow" />
                </div>
                <div className="mt-2 font-display text-2xl font-bold text-white">
                  1,284
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-medium text-white/50">
                    Fuel Efficiency
                  </span>
                  <Fuel className="h-4 w-4 text-cyan-glow" />
                </div>
                <div className="mt-2 font-display text-2xl font-bold text-white">
                  94.2%
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 md:col-span-3">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-medium text-white/50">
                    Utilization Trend
                  </span>
                  <TrendingUp className="h-4 w-4 text-cyan-glow" />
                </div>
                <div className="mt-3 flex h-16 items-end gap-1.5">
                  {[40, 55, 45, 70, 60, 80, 65, 90, 75, 95, 85, 100].map(
                    (h, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        whileInView={{ height: `${h}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: i * 0.04 }}
                        className="flex-1 rounded-t bg-grad-primary opacity-80"
                      />
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Dashboard cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {dashboards.map((d, i) => (
            <motion.div
              key={d.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="flex items-start gap-4 rounded-2xl border border-base-border bg-grad-panel p-6"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-grad-primary shadow-glow">
                <LayoutDashboard className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-display text-[15px] font-semibold text-white">
                  {d.name}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-white/50">
                  {d.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

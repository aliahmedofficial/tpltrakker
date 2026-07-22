"use client";

import { motion } from "framer-motion";
import {
  Fuel,
  Boxes,
  Truck,
  Gauge,
  Droplets,
  Sprout,
  Sticker,
  Snowflake,
  Wallet,
  Users,
  ShieldCheck,
  Flame,
  ShieldAlert,
  Network,
  KeyRound,
  BatteryCharging,
  ClipboardCheck,
  ScanEye,
  Radar,
  ParkingSquare,
} from "lucide-react";
import { industrialIot, buildingAutomation } from "@/data/content";

const iotIcons: Record<string, any> = {
  "Fuel Monitoring": Fuel,
  "Moveable Asset Tracking": Boxes,
  "Fleet Management": Truck,
  "Fleet Pro": Gauge,
  "Water Level Monitoring": Droplets,
  "Smart Agriculture Management": Sprout,
  "Smart Stickers": Sticker,
  "Cold Chain Monitoring": Snowflake,
  "Cash Van Monitoring": Wallet,
  "Smart Audience Mapping": Users,
  "Industrial Safety & Compliance": ShieldCheck,
};

const automationIcons: Record<string, any> = {
  "Fire Alarm & Life Safety System": Flame,
  "Hostile Vehicle Mitigation & Road Barriers": ShieldAlert,
  "Network Systems & OFC Infrastructure": Network,
  "Smart Access & Time Attendance Solutions": KeyRound,
  "Power Backup & Solar Energy Solutions": BatteryCharging,
  "Visitor Management System": ClipboardCheck,
  "Security Screening & Scanning Systems": ScanEye,
  "Laser Beam & E-Fence": Radar,
  "Smart Vehicle Access & Parking Management": ParkingSquare,
};

export default function IndustrialIot() {
  return (
    <section id="industrial-iot" className="section-pad relative">
      <div className="container-px mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="text-[13px] font-semibold uppercase tracking-widest text-cyan-glow">
            Industrial IoT Solutions
          </span>
          <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-tight tracking-tight text-white">
            Connected Intelligence Across Your Operations
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-white/55">
            Unlock the power of connected intelligence across your business.
            Leverage real-time insights to streamline operations, optimize
            assets, and drive measurable performance.
          </p>
        </motion.div>

        {/* Core IoT grid */}
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {industrialIot.map((name, i) => {
            const Icon = iotIcons[name] ?? Boxes;
            return (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
                className="group flex items-center gap-4 rounded-2xl border border-base-border bg-grad-panel p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-glow/30 hover:shadow-glow"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/5 text-cyan-glow ring-1 ring-white/10 transition-colors duration-300 group-hover:bg-grad-primary group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-[14px] font-semibold leading-snug text-white/85">
                  {name}
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* Building Automation subgrid */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="mt-16 rounded-2xl border border-base-border bg-grad-panel p-8"
        >
          <h3 className="font-display text-lg font-semibold text-white">
            Building Automation Solutions
          </h3>
          <p className="mt-2 max-w-2xl text-[13.5px] text-white/50">
            A full suite of physical security and building-management systems
            engineered for enterprise campuses and critical infrastructure.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {buildingAutomation.map((name) => {
              const Icon = automationIcons[name] ?? ShieldCheck;
              return (
                <div
                  key={name}
                  className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4 transition-colors hover:border-cyan-glow/30"
                >
                  <Icon className="mt-0.5 h-4.5 w-4.5 shrink-0 text-cyan-glow" />
                  <span className="text-[13px] font-medium leading-snug text-white/70">
                    {name}
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { scaleIn } from "@/lib/motion";
import {
  Fuel,
  Pill,
  Shirt,
  ShoppingCart,
  Landmark,
  Building2,
  FlaskConical,
  Truck,
  Tv,
  Radio,
  Clock,
  Zap,
  Siren,
  ShieldCheck,
} from "lucide-react";
import { industries } from "@/data/content";

const industryIcons: Record<string, any> = {
  "Oil & Gas": Fuel,
  Pharma: Pill,
  Textile: Shirt,
  FMCG: ShoppingCart,
  Government: Landmark,
  Banking: Building2,
  Chemical: FlaskConical,
  Logistics: Truck,
  Media: Tv,
  Telecom: Radio,
  "On-Demand": Clock,
  Energy: Zap,
  Ambulance: Siren,
  Insurance: ShieldCheck,
};

export default function Industries() {
  return (
    <section id="industries" className="section-pad relative">
      <div className="container-px mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="text-[13px] font-semibold uppercase tracking-widest text-cyan-glow">
            Our Diverse Clientele
          </span>
          <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-tight tracking-tight text-white">
            Trusted Across 14 Industries
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-white/55">
            From energy majors to public sector institutions, TPL Trakker
            powers mission-critical operations across Pakistan&apos;s most
            demanding sectors.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
          {industries.map((industry, i) => {
            const Icon = industryIcons[industry] ?? Building2;
            return (
              <motion.div
                key={industry}
                variants={scaleIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                custom={(i % 7) * 0.05}
                transition={{ duration: 0.4 }}
                className="group flex flex-col items-center gap-3 rounded-xl border border-base-border bg-grad-panel p-5 text-center transition-all duration-300 hover:border-cyan-glow/30 hover:shadow-glow"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 text-cyan-glow ring-1 ring-white/10 transition-colors duration-300 group-hover:bg-grad-primary group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-[12.5px] font-semibold text-white/70">
                  {industry}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

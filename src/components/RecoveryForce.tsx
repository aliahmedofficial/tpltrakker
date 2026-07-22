"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Zap, PhoneCall, ArrowRight } from "lucide-react";

const points = [
  {
    icon: Zap,
    title: "Instant Access",
    copy: "Access vehicle information instantly the moment a theft or snatch is reported.",
  },
  {
    icon: PhoneCall,
    title: "Dedicated After-Sales Support",
    copy: "A dedicated recovery team supports you end-to-end through the recovery process.",
  },
  {
    icon: ShieldCheck,
    title: "Nationwide Assistance",
    copy: "Recovery assistance available nationwide for snatch and theft cases.",
  },
];

export default function RecoveryForce() {
  return (
    <section id="recovery-force" className="section-pad relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.12),transparent_60%)]" />
      <div className="container-px relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="text-[13px] font-semibold uppercase tracking-widest text-cyan-glow">
            Stolen Vehicle Recovery Force
          </span>
          <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-tight tracking-tight text-white">
            From &ldquo;Out of Sight&rdquo; to{" "}
            <span className="text-gradient">&ldquo;Back in Your Drive&rdquo;</span>
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-white/55">
            Our dedicated Stolen Vehicle Recovery Force delivers nationwide
            recovery assistance for snatch and theft cases — giving you
            instant access to vehicle information, backed by dedicated
            after-sales support to swiftly recover your vehicle when it
            matters most.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-5 sm:grid-cols-3">
          {points.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-2xl border border-base-border bg-grad-panel p-6 text-center"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-grad-primary shadow-glow">
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="mt-4 font-display text-[15px] font-semibold text-white">
                  {p.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-white/50">
                  {p.copy}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mx-auto mt-12 flex max-w-md flex-col items-center gap-4"
        >
          <a
            href="#cta"
            className="group flex w-full items-center justify-center gap-2 rounded-xl bg-grad-primary px-7 py-3.5 text-[14px] font-semibold text-white shadow-glow-lg transition-transform duration-200 hover:scale-[1.02]"
          >
            Learn About Recovery Support
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

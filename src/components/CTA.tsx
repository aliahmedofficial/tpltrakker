"use client";

import { motion } from "framer-motion";
import { ArrowRight, Phone, Mail } from "lucide-react";

export default function CTA() {
  return (
    <section id="cta" className="section-pad relative overflow-hidden">
      <div className="container-px mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[2rem] border border-base-border bg-grad-panel px-8 py-16 text-center sm:px-16"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(34,211,238,0.18),transparent_60%)]" />
          <motion.div
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-glow/20 blur-[100px]"
          />

          <div className="relative">
            <span className="text-[13px] font-semibold uppercase tracking-widest text-cyan-glow">
              Get Started
            </span>
            <h2 className="mx-auto mt-4 max-w-2xl font-display text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-tight tracking-tight text-white">
              Ready to Enable Smarter Operations?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-[16px] leading-relaxed text-white/55">
              Join Pakistan&apos;s largest enterprises running on TPL
              Trakker&apos;s connected car, IoT, AI and surveillance
              ecosystem — 25 years of expertise, ready to work for you.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="tel:+922111000300"
                className="group flex items-center gap-2 rounded-xl bg-grad-primary px-8 py-4 text-[14px] font-semibold text-white shadow-glow-lg transition-transform duration-200 hover:scale-[1.03]"
              >
                <Phone className="h-4 w-4" />
                Call Center
              </a>
              <a
                href="mailto:info@tpltrakker.com"
                className="glass flex items-center gap-2 rounded-xl px-8 py-4 text-[14px] font-semibold text-white/85 transition-colors hover:bg-white/10"
              >
                <Mail className="h-4 w-4" />
                Email Sales
              </a>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <a
                href="https://play.google.com/store/apps/details?id=com.tpltrakker.main&hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-3xl border border-white/10 bg-[#0c1119]/90 p-3 transition-transform duration-200 hover:-translate-y-1 hover:border-cyan-glow/30"
              >
                <img
                  src="/assets/google-play-badge.svg"
                  alt="Get it on Google Play"
                  loading="lazy"
                  className="h-12 w-full object-contain"
                />
              </a>
              <a
                href="https://apps.apple.com/pk/app/tpl-trakker/id646287839"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-3xl border border-white/10 bg-[#0c1119]/90 p-3 transition-transform duration-200 hover:-translate-y-1 hover:border-cyan-glow/30"
              >
                <img
                  src="/assets/app-store-badge.svg"
                  alt="Download on the App Store"
                  loading="lazy"
                  className="h-12 w-full object-contain"
                />
              </a>
            </div>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 border-t border-white/10 pt-8 text-[13px] text-white/45 sm:flex-row sm:gap-8">
              <a href="tel:+922111000300" className="flex items-center gap-2 text-white/75 hover:text-white">
                <Phone className="h-3.5 w-3.5 text-brand-glow" />
                (021) 111 000 300
              </a>
              <a href="mailto:info@tpltrakker.com" className="flex items-center gap-2 text-white/75 hover:text-white">
                <Mail className="h-3.5 w-3.5 text-brand-glow" />
                info@tpltrakker.com
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

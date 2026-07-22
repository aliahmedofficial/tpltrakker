"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { CheckCircle2, Sparkles } from "lucide-react";
import { aiSolutions } from "@/data/content";

export default function AiSolutions() {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <section id="ai-solutions" className="section-pad relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-grad-radial-glow opacity-60" />
      <div className="container-px relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold uppercase tracking-widest text-cyan-glow">
            <Sparkles className="h-3.5 w-3.5" />
            AI Solutions
          </span>
          <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-tight tracking-tight text-white">
            Next-Generation AI &amp; Intelligent Automation
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-white/55">
            Empowering businesses with next-generation AI and intelligent
            automation. Streamline workflows, make smarter decisions, and
            accelerate digital transformation with our AI-powered solutions.
          </p>
        </motion.div>

        {/* Category tabs */}
        <div className="mt-12 flex flex-wrap justify-center gap-2">
          {aiSolutions.map((cat, i) => (
            <button
              key={cat.category}
              onClick={() => setActiveCategory(i)}
              className={`rounded-full px-5 py-2.5 text-[13px] font-semibold transition-all duration-300 ${
                activeCategory === i
                  ? "bg-grad-primary text-white shadow-glow"
                  : "glass text-white/60 hover:text-white"
              }`}
            >
              {cat.category}
            </button>
          ))}
        </div>

        {/* Products grid for active category */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mt-12 grid gap-6 lg:grid-cols-2"
        >
          {aiSolutions[activeCategory].products.map((product, i) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative overflow-hidden rounded-2xl border border-base-border bg-grad-panel p-7 transition-all duration-300 hover:border-cyan-glow/30 hover:shadow-glow"
            >
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-cyan-glow/10 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <h3 className="relative font-display text-[17px] font-semibold leading-snug text-white">
                {product.name}
              </h3>
              <p className="relative mt-3 text-[13.5px] leading-relaxed text-white/55">
                {product.description}
              </p>
              <div className="relative mt-5 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-white/10 pt-5">
                {product.features.map((f) => (
                  <div
                    key={f}
                    className="flex items-start gap-2 text-[12.5px] text-white/65"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-glow" />
                    <span className="leading-snug">{f}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

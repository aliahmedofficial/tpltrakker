"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  CheckCircle2,
  CircleDot,
  Cpu,
  MapPin,
  SignalHigh,
  Truck,
  TrendingUp,
  Wifi,
} from "lucide-react";
import { fadeUp, fadeLeft, fadeRight, blurFade, stagger } from "@/lib/motion";

const fleetKpis = [
  { label: "Total Vehicles", icon: Truck, key: "total", color: "text-cyan-glow" },
  { label: "Running", icon: SignalHigh, key: "running", color: "text-emerald-400" },
  { label: "Idle", icon: Wifi, key: "idle", color: "text-amber-400" },
  { label: "Stopped", icon: BarChart3, key: "stopped", color: "text-rose-400" },
  { label: "Offline", icon: CircleDot, key: "offline", color: "text-slate-300" },
];

const statusCards = [
  {
    title: "North Corridor",
    route: "Karachi → Lahore",
    status: "Running",
    vehicles: 14,
    delay: "On time",
    icon: MapPin,
    statusColor: "bg-emerald-500/20 text-emerald-300",
  },
  {
    title: "Urban Delivery",
    route: "Islamabad → Rawalpindi",
    status: "Idle",
    vehicles: 7,
    delay: "15 min wait",
    icon: Truck,
    statusColor: "bg-amber-500/20 text-amber-300",
  },
  {
    title: "Field Support",
    route: "Lahore → Multan",
    status: "Stopped",
    vehicles: 3,
    delay: "2 min stop",
    icon: Cpu,
    statusColor: "bg-rose-500/20 text-rose-300",
  },
];

const liveChartData = [
  { label: "06:00", value: 42 },
  { label: "08:00", value: 53 },
  { label: "10:00", value: 61 },
  { label: "12:00", value: 57 },
  { label: "14:00", value: 68 },
  { label: "16:00", value: 74 },
  { label: "18:00", value: 69 },
  { label: "20:00", value: 75 },
];

const donutMetrics = [
  { label: "On Route", value: 54, color: "#34d399" },
  { label: "Parked", value: 22, color: "#f59e0b" },
  { label: "Stopped", value: 14, color: "#fb7185" },
  { label: "Offline", value: 10, color: "#94a3b8" },
];

function formatValue(value: number) {
  return value.toLocaleString("en-US");
}

const donutCircles = donutMetrics.map((segment, index) => {
  const circumference = 2 * Math.PI * 58;
  const dash = (segment.value / 100) * circumference;
  const previous = donutMetrics.slice(0, index).reduce((sum, item) => sum + (item.value / 100) * circumference, 0);

  return (
    <motion.circle
      key={segment.label}
      cx="80"
      cy="80"
      r="58"
      fill="none"
      stroke={segment.color}
      strokeWidth="20"
      strokeDasharray={`${dash} ${circumference - dash}`}
      strokeDashoffset={-previous}
      strokeLinecap="round"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
    />
  );
});

export default function LiveDashboard() {
  const [counters, setCounters] = useState({
    total: 280,
    running: 176,
    idle: 54,
    stopped: 32,
    offline: 18,
  });

  const linePath = useMemo(() => {
    const width = 380;
    const height = 160;
    const max = Math.max(...liveChartData.map((point) => point.value));
    return liveChartData
      .map((point, index) => {
        const x = (width / (liveChartData.length - 1)) * index;
        const y = height - (point.value / max) * (height - 28) - 12;
        return `${index === 0 ? "M" : "L"} ${x} ${y}`;
      })
      .join(" ");
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCounters((current) => {
        const delta = {
          total: 0,
          running: Math.max(160, Math.min(190, current.running + (Math.random() > 0.5 ? 1 : -1))),
          idle: Math.max(45, Math.min(60, current.idle + (Math.random() > 0.5 ? 1 : -1))),
          stopped: Math.max(25, Math.min(38, current.stopped + (Math.random() > 0.5 ? 1 : -1))),
          offline: Math.max(15, Math.min(22, current.offline + (Math.random() > 0.5 ? 1 : -1))),
        };
        return { ...current, ...delta };
      });
    }, 3200);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section id="fleet-dashboard" className="section-pad relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.16),transparent_45%)]" />
      <div className="container-px mx-auto max-w-7xl relative z-10">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-120px" }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="text-[13px] font-semibold uppercase tracking-widest text-cyan-glow">
            Live Fleet Tracking
          </span>
          <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-tight tracking-tight text-white">
            Real-Time Fleet Visibility for Modern Operations
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-white/55">
            Monitor vehicle status, active routes, and fleet performance with a premium dashboard experience built for logistics teams and mobile operations.
          </p>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-120px" }}
          className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-5"
        >
          {fleetKpis.map((kpi, index) => {
            const Icon = kpi.icon;
            return (
              <motion.div
                key={kpi.key}
                variants={fadeUp}
                custom={index * 0.08}
                className="group overflow-hidden rounded-3xl border border-base-border bg-grad-panel p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-glow/30 hover:shadow-glow"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/45">
                      {kpi.label}
                    </p>
                    <div className="mt-4 flex items-center gap-2">
                      <span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 ${kpi.color}`}>
                        <Icon className="h-6 w-6" />
                      </span>
                      <span className="text-3xl font-semibold text-white">
                        {formatValue(counters[kpi.key as keyof typeof counters])}
                      </span>
                    </div>
                  </div>
                  <motion.span
                    animate={{ scale: [1, 1.08, 1] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                    className="inline-flex h-3.5 w-3.5 rounded-full bg-cyan-glow shadow-glow"
                  />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="mt-10 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-120px" }}
            className="rounded-[2rem] border border-base-border bg-[#161b25]/90 p-6 shadow-panel"
          >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white/45">
                  Active Route Performance
                </p>
                <h3 className="mt-4 text-2xl font-semibold text-white">
                  320 vehicles on the road right now
                </h3>
              </div>
              <div className="inline-flex items-center gap-3 rounded-3xl bg-white/5 px-4 py-3 text-sm font-medium text-white/70">
                <TrendingUp className="h-4 w-4 text-cyan-glow" />
                Live update every 3 seconds
              </div>
            </div>

            <div className="mt-8 overflow-hidden rounded-3xl bg-[#0e1320] p-5">
              <svg viewBox="0 0 380 170" className="w-full">
                <defs>
                  <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#22d3ee" />
                    <stop offset="100%" stopColor="#f97316" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 128 C60 112 110 80 150 90 C190 100 230 60 280 72 C330 84 380 44 380 44"
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="2"
                />
                <motion.path
                  d={linePath}
                  fill="none"
                  stroke="url(#lineGradient)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.4, ease: "easeInOut" }}
                />
                {liveChartData.map((point, index) => {
                  const width = 380;
                  const height = 160;
                  const max = Math.max(...liveChartData.map((p) => p.value));
                  const x = (width / (liveChartData.length - 1)) * index;
                  const y = height - (point.value / max) * (height - 28) - 12;
                  return (
                    <motion.circle
                      key={point.label}
                      cx={x}
                      cy={y}
                      r="5"
                      fill="#0f172a"
                      stroke="#22d3ee"
                      strokeWidth="2"
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.06 }}
                    />
                  );
                })}
              </svg>

              <div className="mt-6 grid grid-cols-3 gap-4 text-sm text-white/60 sm:grid-cols-6">
                {liveChartData.map((point) => (
                  <div key={point.label} className="rounded-3xl bg-white/5 p-3 text-center">
                    <div className="font-medium text-white">{point.value}</div>
                    <div className="mt-1 uppercase tracking-[0.2em] text-[11px] text-white/45">
                      {point.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="grid gap-6">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-120px" }}
              className="rounded-[2rem] border border-base-border bg-grad-panel p-6 shadow-panel"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white/45">
                    Fleet Distribution
                  </p>
                  <h3 className="mt-4 text-2xl font-semibold text-white">Vehicle Status Mix</h3>
                </div>
                <div className="inline-flex items-center gap-2 rounded-3xl bg-white/5 px-4 py-3 text-sm text-white/75">
                  <CheckCircle2 className="h-4 w-4 text-cyan-glow" />
                  Real-Time
                </div>
              </div>

              <div className="mt-8 flex items-center justify-between gap-6">
                <svg viewBox="0 0 160 160" className="h-40 w-40">
                  <circle cx="80" cy="80" r="58" fill="none" stroke="#0f172a" strokeWidth="20" />
                  {donutCircles}
                  <text x="80" y="88" textAnchor="middle" className="text-[13px] font-semibold fill-white">
                    78% Active
                  </text>
                </svg>

                <div className="grid gap-3">
                  {donutMetrics.map((segment) => (
                    <div key={segment.label} className="flex items-center gap-3 rounded-3xl bg-white/5 px-4 py-3">
                      <span style={{ backgroundColor: segment.color }} className="h-3.5 w-3.5 rounded-full" />
                      <div>
                        <p className="text-sm font-semibold text-white">{segment.label}</p>
                        <p className="text-xs text-white/50">{segment.value}%</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={fadeRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-120px" }}
              className="rounded-[2rem] border border-base-border bg-[#0f172a]/95 p-6 shadow-panel"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white/45">
                    Route Preview
                  </p>
                  <h3 className="mt-4 text-2xl font-semibold text-white">Live Map Snapshot</h3>
                </div>
                <div className="inline-flex items-center gap-2 rounded-3xl bg-white/5 px-4 py-3 text-sm text-white/75">
                  <MapPin className="h-4 w-4 text-cyan-glow" />
                  Demo data
                </div>
              </div>

              <div className="mt-8 overflow-hidden rounded-[2rem] border border-white/10 bg-[#111827] p-4">
                <svg viewBox="0 0 360 220" className="h-full w-full rounded-[1.5rem] bg-[#0b1220]">
                  <defs>
                    <linearGradient id="mapGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#22d3ee" />
                      <stop offset="100%" stopColor="#818cf8" />
                    </linearGradient>
                  </defs>
                  <rect x="16" y="16" width="328" height="188" rx="28" fill="#08101e" />
                  <path d="M48 180 C90 155 110 125 154 124 C198 123 248 148 296 138" fill="none" stroke="rgba(56,189,248,0.22)" strokeWidth="4" strokeLinecap="round" />
                  <motion.path
                    d="M48 180 C90 155 110 125 154 124 C198 123 248 148 296 138"
                    fill="none"
                    stroke="url(#mapGradient)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray="12 10"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.4, ease: "easeOut" }}
                  />
                  <motion.circle
                    cx="48"
                    cy="180"
                    r="8"
                    fill="#38bdf8"
                    animate={{ cx: [48, 92, 118, 154], cy: [180, 154, 130, 124] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                  />
                  <motion.circle
                    cx="110"
                    cy="126"
                    r="6"
                    fill="#4f46e5"
                    animate={{ cx: [110, 140, 184, 214], cy: [126, 125, 136, 144] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "linear", delay: 1.2 }}
                  />
                  <motion.circle
                    cx="198"
                    cy="124"
                    r="6"
                    fill="#22d3ee"
                    animate={{ cx: [198, 218, 248, 296], cy: [124, 139, 148, 138] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "linear", delay: 2.4 }}
                  />
                </svg>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {statusCards.map((card, index) => {
                    const Icon = card.icon;
                    return (
                      <motion.div
                        key={card.title}
                        variants={blurFade}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-120px" }}
                        custom={index * 0.08}
                        className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-3">
                              <span className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/5 ${card.statusColor}`}>
                                <Icon className="h-5 w-5" />
                              </span>
                              <div>
                                <h4 className="text-base font-semibold text-white">{card.title}</h4>
                                <p className="text-xs uppercase tracking-[0.24em] text-white/45">{card.route}</p>
                              </div>
                            </div>
                          </div>
                          <div className={`inline-flex items-center gap-2 rounded-2xl px-3 py-2 text-xs font-semibold ${card.statusColor}`}>
                            <span className="inline-flex h-2.5 w-2.5 rounded-full bg-current shadow-[0_0_0_6px_rgba(255,255,255,0.06)] animate-pulse" />
                            {card.status}
                          </div>
                        </div>
                        <div className="mt-5 flex items-center justify-between gap-4 text-sm text-white/70">
                          <span>{card.vehicles} vehicles</span>
                          <span>{card.delay}</span>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

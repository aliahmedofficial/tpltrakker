"use client";

import { Facebook, Globe, Instagram, Linkedin } from "lucide-react";
import { corporateStructure } from "@/data/content";

const footerColumns = [
  {
    title: "Solutions",
    links: [
      { label: "Tracking Solutions", href: "#tracking" },
      { label: "Industrial IoT", href: "#industrial-iot" },
      { label: "AI Solutions", href: "#ai-solutions" },
      { label: "Video Surveillance", href: "#video-surveillance" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Company Overview", href: "#overview" },
      { label: "Dashboards", href: "#dashboards" },
      { label: "Industries", href: "#industries" },
      { label: "Pakistan Coverage", href: "#coverage" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Recovery Force", href: "#recovery-force" },
      { label: "24/7 Call Center", href: "#coverage" },
      { label: "Self-Service Portal", href: "#coverage" },
      { label: "Talk to Sales", href: "https://www.tpltrakker.com" },
    ],
  },
];

const socialLinks = [
  {
    Icon: Linkedin,
    href: "https://pk.linkedin.com/company/tpl-trakker-ltd",
    label: "TPL Trakker LinkedIn",
  },
  {
    Icon: Facebook,
    href: "https://www.facebook.com/trakker.ltd/",
    label: "TPL Trakker Facebook",
  },
  {
    Icon: Instagram,
    href: "https://www.instagram.com/tpl_trakker_ltd",
    label: "TPL Trakker Instagram",
  },
  {
    Icon: Globe,
    href: "https://www.tpltrakker.com",
    label: "TPL Trakker website",
  },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-base-border">
      <div className="container-px mx-auto max-w-7xl py-16">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <img
                src="/assets/Logo.png"
                alt="TPL Trakker"
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="mt-5 max-w-sm text-[13.5px] leading-relaxed text-white/50">
              Pakistan&apos;s leading tracking &amp; IoT ecosystem — 25 years
              of expertise enabling smarter operations across Connected Car,
              Industrial IoT, AI and Video Surveillance.
            </p>
            <div className="mt-6 flex gap-3">
              {socialLinks.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-white/50 transition-colors hover:border-cyan-glow/40 hover:text-cyan-glow"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <h4 className="text-[12.5px] font-semibold uppercase tracking-wider text-white/40">
                  {col.title}
                </h4>
                <ul className="mt-4 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-[13.5px] text-white/60 transition-colors hover:text-cyan-glow"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Group entities strip */}
        <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/10 pt-8">
          <span className="text-[12px] font-medium text-white/35">
            Part of TPL Group:
          </span>
          {corporateStructure.map((entity) => (
            <span key={entity.name} className="text-[12.5px] font-medium text-white/55">
              {entity.name}
            </span>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-[12.5px] text-white/35 sm:flex-row">
          <span>&copy; {new Date().getFullYear()} TPL Trakker. All rights reserved.</span>
          <div className="flex flex-wrap items-center gap-6">
            <a href="/privacy-policy" className="hover:text-cyan-glow">
              Privacy Policy
            </a>
            <a href="/terms-and-conditions" className="hover:text-cyan-glow">
              Terms of Service
            </a>
            <a
              href="https://www.tpltrakker.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-glow"
            >
              Official Website
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Menu, X, ChevronDown } from "lucide-react";

type NavLink = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

const navLinks: NavLink[] = [
  { label: "Overview", href: "#overview" },
  {
    label: "Solutions",
    href: "#solutions",
    children: [
      { label: "Tracking Solutions", href: "#tracking" },
      { label: "Industrial IoT", href: "#industrial-iot" },
      { label: "AI Solutions", href: "#ai-solutions" },
      { label: "Video Surveillance", href: "#video-surveillance" },
    ],
  },
  { label: "Dashboards", href: "#dashboards" },
  { label: "Industries", href: "#industries" },
  { label: "Coverage", href: "#coverage" },
  { label: "Recovery Force", href: "#recovery-force" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState("top");

  useEffect(() => {
    const sectionIds = [
      "top",
      "overview",
      "tracking",
      "industrial-iot",
      "ai-solutions",
      "video-surveillance",
      "dashboards",
      "industries",
      "coverage",
      "recovery-force",
      "cta",
    ];

    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const scrollPosition = window.scrollY + 140;
      const current = sectionIds.reduce((currentId, id) => {
        const section = document.getElementById(id);
        if (!section) return currentId;
        return section.offsetTop <= scrollPosition ? id : currentId;
      }, "top");
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActiveLink = (href: string) => {
    const sectionId = href.replace("#", "");
    if (sectionId === "solutions") {
      return ["tracking", "industrial-iot", "ai-solutions", "video-surveillance"].includes(activeSection);
    }
    return activeSection === sectionId;
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="container-px">
        <nav
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-5 py-3 transition-all duration-500 ${
            scrolled
              ? "glass bg-base-black/95 border border-white/10 shadow-panel"
              : "border border-transparent bg-transparent"
          }`}
        >
          {/* Logo */}
          <a href="#top" className="flex items-center gap-2.5">
            <img
              src="/assets/Logo.png"
              alt="TPL Trakker"
              className="h-10 w-auto object-contain"
            />
          </a>

          {/* Desktop Links */}
          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => link.children && setOpenDropdown(link.label)}
                onMouseLeave={() => link.children && setOpenDropdown(null)}
              >
                <a
                  href={link.href}
                  aria-current={isActiveLink(link.href) ? "page" : undefined}
                  className={`flex items-center gap-1 rounded-lg px-4 py-2 text-[13px] font-medium transition-colors duration-200 hover:bg-white/5 hover:text-white ${
                    isActiveLink(link.href) ? "text-white" : "text-white/70"
                  }`}
                >
                  {link.label}
                  {link.children && (
                    <ChevronDown className="h-3.5 w-3.5 opacity-60" />
                  )}
                </a>

                <AnimatePresence>
                  {link.children && openDropdown === link.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18 }}
                      className="glass absolute left-0 top-full mt-2 w-64 rounded-xl p-2 shadow-panel"
                    >
                      {link.children.map((child) => (
                        <a
                          key={child.label}
                          href={child.href}
                          className={`block rounded-lg px-3 py-2.5 text-[13px] font-medium transition-colors duration-200 ${
                            activeSection === child.href.replace("#", "")
                              ? "text-white"
                              : "text-white/70 hover:text-cyan-glow"
                          }`}
                        >
                          {child.label}
                        </a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="#cta"
              className="rounded-lg bg-grad-primary px-5 py-2.5 text-[13px] font-semibold text-white shadow-glow transition-transform duration-200 hover:scale-[1.03]"
            >
              Get Started
            </a>
            <a
              href="https://mytrakker.tpltrakker.com/TPLMyTrakker1/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-white/10 bg-white/5 px-5 py-2.5 text-[13px] font-semibold text-white transition-all duration-200 hover:border-cyan-glow/40 hover:bg-white/10"
            >
              Login <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="container-px overflow-hidden lg:hidden"
          >
            <div className="glass mx-auto mt-3 flex max-w-7xl flex-col gap-1 rounded-2xl p-4 shadow-panel">
              {navLinks.map((link) => (
                <div key={link.label}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-3 py-3 text-sm font-medium text-white/80 hover:bg-white/5 hover:text-white"
                  >
                    {link.label}
                  </a>
                  {link.children && (
                    <div className="ml-3 flex flex-col gap-0.5 border-l border-white/10 pl-3">
                      {link.children.map((child) => (
                        <a
                          key={child.label}
                          href={child.href}
                          onClick={() => setMobileOpen(false)}
                          className="block rounded-lg px-3 py-2 text-[13px] text-white/50 hover:text-cyan-glow"
                        >
                          {child.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <a
                href="#cta"
                onClick={() => setMobileOpen(false)}
                className="mt-2 rounded-lg bg-grad-primary px-5 py-3 text-center text-sm font-semibold text-white shadow-glow"
              >
                Get Started
              </a>
              <a
                href="https://mytrakker.tpltrakker.com/TPLMyTrakker1/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-2 rounded-lg border border-white/10 bg-white/5 px-5 py-3 text-center text-sm font-semibold text-white transition-all duration-200 hover:border-cyan-glow/40 hover:bg-white/10"
              >
                Portal Login
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

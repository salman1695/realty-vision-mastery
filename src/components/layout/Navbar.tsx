"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useScroll, useMotionValueEvent, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/config/siteData";

interface NavbarProps {
  onOpenWaitlist?: () => void;
}

export default function Navbar({ onOpenWaitlist }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setIsScrolled(latest > 10);

    if (isMobileOpen || latest <= 80) {
      setIsHidden(false);
      return;
    }

    if (latest > previous && latest > 80) {
      setIsHidden(true);
    } else if (latest < previous) {
      setIsHidden(false);
    }
  });

  return (
    <>
      {/* ── Fixed 3px Top Gold Scroll Progress Bar ── */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-gold-metallic origin-left z-[70] pointer-events-none"
        style={{ scaleX }}
        aria-hidden="true"
      />

      <motion.header
        animate={{ y: isHidden ? "-100%" : 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        style={{ backgroundColor: "rgba(6, 18, 38, 0.92)" }}
        className={[
          "sticky top-0 z-50 backdrop-blur-md transition-shadow duration-300",
          "border-b border-[#C9A24B]/25",
          isScrolled ? "shadow-[0_8px_30px_rgba(6,18,38,0.65)]" : "",
        ].join(" ")}
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            {/* ── Brand Logo ── */}
            <Link
              href="/"
              className="flex items-center gap-3 group flex-shrink-0"
              aria-label="Realty Vision Mastery Academy — Home"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded border border-[#C9A24B]/55 bg-[#0B1F3A] group-hover:border-[#E9D49A] transition-colors duration-200 flex-shrink-0">
                <span
                  className="text-gold-metallic font-bold text-sm tracking-wider"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  RVM
                </span>
              </div>

              <div className="hidden sm:flex flex-col leading-none gap-0.5">
                <span
                  className="text-gold-metallic text-base tracking-wide"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Realty Vision Mastery
                </span>
                <span className="text-[#E9D49A]/65 text-[10px] tracking-[0.22em] uppercase">
                  Academy™
                </span>
              </div>
            </Link>

            {/* ── Desktop Nav Links with Gold Underline Reveal ── */}
            <div className="hidden md:flex items-center gap-7">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative text-sm font-medium text-slate-200 hover:text-[#E9D49A] transition-colors duration-200 py-1 group"
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 right-0 h-px bg-[#C9A24B] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
                </Link>
              ))}
            </div>

            {/* ── CTA & Mobile Toggle ── */}
            <div className="flex items-center gap-3">
              <button
                onClick={onOpenWaitlist}
                className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded bg-[#b91c1c] hover:bg-[#dc2626] text-white border border-[#b91c1c]/80 hover:border-[#dc2626] transition-all duration-200 shadow-[0_0_20px_rgba(185,28,28,0.3)] hover:shadow-[0_0_28px_rgba(220,38,38,0.5)]"
              >
                Get Early Access
              </button>

              <button
                onClick={() => setIsMobileOpen((prev) => !prev)}
                className="md:hidden p-2 text-slate-200 hover:text-[#E9D49A] transition-colors"
                aria-label={isMobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMobileOpen}
              >
                {isMobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>

          {/* ── Mobile Menu ── */}
          {isMobileOpen && (
            <div className="md:hidden border-t border-[#C9A24B]/20 py-3 pb-5 space-y-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileOpen(false)}
                  className="block px-4 py-3 text-sm font-medium rounded text-slate-200 hover:text-[#E9D49A] hover:bg-[#0B1F3A] transition-colors duration-150"
                >
                  {link.label}
                </Link>
              ))}
              <div className="px-4 pt-3">
                <button
                  onClick={() => {
                    setIsMobileOpen(false);
                    onOpenWaitlist?.();
                  }}
                  className="w-full py-3 text-sm font-semibold rounded bg-[#b91c1c] hover:bg-[#dc2626] text-white transition-colors duration-200"
                >
                  Get Early Access
                </button>
              </div>
            </div>
          )}
        </nav>
      </motion.header>
    </>
  );
}

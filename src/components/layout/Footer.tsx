import Link from "next/link";
import { NAV_LINKS, VERIFIED_STATS } from "@/config/siteData";

export default function Footer() {
  return (
    <footer className="bg-[#061226] border-t border-[#C9A24B]/25">
      {/* ── Stats Band ── */}
      <div className="bg-[#0B1F3A] border-b border-[#C9A24B]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {VERIFIED_STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div
                  className="text-gold-metallic font-bold text-2xl sm:text-3xl mb-1"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {stat.value}
                </div>
                <div className="text-[#E9D49A] text-xs font-semibold tracking-widest uppercase mb-1">
                  {stat.label}
                </div>
                <div className="text-slate-400 text-xs leading-snug hidden sm:block">
                  {stat.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Main Footer ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded border border-[#C9A24B]/50 bg-[#0B1F3A]">
                <span
                  className="text-gold-metallic font-bold text-sm"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  RVM
                </span>
              </div>
              <div>
                <div
                  className="text-gold-metallic font-bold text-base"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Realty Vision Mastery
                </div>
                <div className="text-[#E9D49A]/60 text-[10px] tracking-[0.18em] uppercase">
                  Academy™
                </div>
              </div>
            </div>

            <p className="text-slate-300 text-sm leading-relaxed max-w-xs">
              The premier executive education platform for real estate
              professionals committed to building lasting wealth and market
              authority.
            </p>

            <div className="pt-2 space-y-1">
              <div className="text-[#C9A24B] text-xs tracking-wider uppercase font-semibold">
                Est. 1995 · Award-Winning Education
              </div>
              <div className="text-slate-400 text-xs">
                2024 BBB Torch Award for Ethics in Business
              </div>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h3
              className="text-gold-metallic font-semibold text-base mb-5 tracking-wide"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-300 hover:text-[#E9D49A] text-sm transition-colors duration-150 group flex items-center gap-1.5"
                  >
                    <span className="w-3 h-px bg-[#C9A24B]/40 group-hover:bg-[#E9D49A] transition-colors duration-150" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Programs & Legal */}
          <div>
            <h3
              className="text-gold-metallic font-semibold text-base mb-5 tracking-wide"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Programs
            </h3>
            <ul className="space-y-2.5 mb-8">
              {[
                "Full Academy Access",
                "Individual Courses",
                "Live Coaching",
                "Technology Stack",
                "Agent Portal",
              ].map((item) => (
                <li key={item}>
                  <span className="text-slate-300 text-sm flex items-center gap-1.5 cursor-default">
                    <span className="w-3 h-px bg-[#C9A24B]/40" />
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-[#C9A24B]/15">
              <p className="text-slate-400 text-xs leading-relaxed">
                Results not guaranteed. Individual outcomes vary based on
                market conditions, effort, and experience.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-[#C9A24B]/15 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-400 text-xs">
            © 2026 Realty Vision Mastery Academy™. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Service", "Disclaimer"].map(
              (item) => (
                <span
                  key={item}
                  className="text-slate-400 hover:text-slate-200 text-xs transition-colors cursor-pointer"
                >
                  {item}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}

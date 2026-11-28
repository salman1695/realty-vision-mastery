"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Play,
  Star,
  Shield,
  Zap,
  BookOpen,
  Users,
  Cpu,
  Download,
  ChevronRight,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WaitlistModal from "@/components/ui/WaitlistModal";
import IntroVideoModal from "@/components/ui/IntroVideoModal";
import LuxuryBackdrop from "@/components/ui/LuxuryBackdrop";
import MeetMoniqueSection from "@/components/sections/MeetMoniqueSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import { FadeInUp, StaggerContainer } from "@/components/ui/MotionWrapper";
import { VERIFIED_STATS } from "@/config/siteData";

function StatBlock({
  value,
  label,
  description,
  delay,
}: {
  value: string;
  label: string;
  description: string;
  delay: number;
}) {
  return (
    <FadeInUp delay={delay}>
      <div className="text-center px-6 py-2">
        <div
          className="text-4xl sm:text-5xl font-normal mb-2 text-gold-metallic"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {value}
        </div>
        <div className="text-[#12233D] text-xs font-bold tracking-widest uppercase mb-1">
          {label}
        </div>
        <div className="text-[#4A5A70] text-xs leading-snug max-w-[160px] mx-auto">
          {description}
        </div>
      </div>
    </FadeInUp>
  );
}

function PillarCard({
  icon: Icon,
  title,
  subtitle,
  description,
  href,
  delay,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  title: string;
  subtitle: string;
  description: string;
  href: string;
  delay: number;
}) {
  return (
    <FadeInUp delay={delay}>
      <div className="relative rounded-xl bg-white border border-[#DCE3EC] hover:border-[#C9A24B]/60 shadow-sm hover:shadow-[0_12px_40px_-12px_rgba(201,162,75,0.25)] hover:-translate-y-1 transition-all duration-300 p-8 h-full flex flex-col">
        <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-[#C9A24B] to-transparent" />
        <div className="mb-5">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-[#F3F6FA] border border-[#DCE3EC]">
            <Icon size={22} className="text-[#9A7A2E]" />
          </div>
        </div>
        <p className="text-[#9A7A2E] text-[10px] tracking-[0.22em] uppercase font-bold mb-2">
          {subtitle}
        </p>
        <h3
          className="text-[#12233D] text-2xl mb-3 leading-tight"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {title}
        </h3>
        <p className="text-[#4A5A70] text-sm leading-relaxed flex-1 mb-6">
          {description}
        </p>
        <Link
          href={href}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] hover:text-[#9A7A2E] transition-colors group/link"
        >
          Explore
          <ChevronRight
            size={15}
            className="group-hover/link:translate-x-1 transition-transform duration-200"
          />
        </Link>
      </div>
    </FadeInUp>
  );
}

export default function HomePage() {
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <>
      <Navbar onOpenWaitlist={() => setIsWaitlistOpen(true)} />
      <WaitlistModal isOpen={isWaitlistOpen} onClose={() => setIsWaitlistOpen(false)} />
      <IntroVideoModal isOpen={isVideoOpen} onClose={() => setIsVideoOpen(false)} />

      <main className="bg-[#061226]">
        {/* ════════════════════════════════════════════════════════════
            § 1 — HERO (DARK NAVY + SPOTLIGHT #glow + MONIQUE PORTRAIT)
        ════════════════════════════════════════════════════════════ */}
        <section className="relative flex items-center overflow-hidden pt-10 pb-12 lg:pt-12 lg:pb-14">
          <LuxuryBackdrop enableSpotlight />

          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
              {/* LEFT COLUMN */}
              <div className="flex flex-col justify-center">
                <div className="mb-4">
                  <span className="inline-block text-[#E9D49A] text-[11px] tracking-[0.28em] uppercase font-semibold mb-2">
                    Real Estate Professionals
                  </span>
                  <div className="w-20 h-1 bg-[#dc2626] rounded-full" />
                </div>

                <h1
                  className="uppercase leading-[1.02] mb-5"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  <span className="block text-5xl sm:text-6xl lg:text-7xl text-white tracking-tight">
                    Scale Your
                  </span>
                  <span className="block text-5xl sm:text-6xl lg:text-7xl gold-shimmer-text tracking-tight">
                    Results.
                  </span>
                </h1>

                <p className="text-slate-200 text-base sm:text-lg leading-relaxed max-w-lg mb-7">
                  The Premier Education &amp; Coaching Experience for Real Estate Agents
                  and Brokers Ready to Grow, Scale, and Lead.
                </p>

                <div className="flex flex-wrap gap-4 mb-8">
                  <button
                    onClick={() => setIsWaitlistOpen(true)}
                    className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded btn-gold-shimmer font-bold text-sm shadow-[0_4px_24px_rgba(201,162,75,0.3)]"
                  >
                    Get Early Access
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>

                  <Link
                    href="/academy"
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded border border-[#C9A24B]/50 text-[#E9D49A] font-semibold text-sm hover:border-[#E9D49A] hover:bg-white/5 transition-all duration-200"
                  >
                    Explore Academy
                  </Link>
                </div>

                <div className="flex items-stretch divide-x divide-[#C9A24B]/25 border border-[#C9A24B]/25 rounded bg-[#061226]/70 backdrop-blur-sm overflow-hidden">
                  {[
                    { icon: <Star size={13} className="text-[#E9D49A]" />, label: "Proven Strategies" },
                    { icon: <Zap size={13} className="text-[#E9D49A]" />, label: "Scalable Systems" },
                    { icon: <Shield size={13} className="text-[#E9D49A]" />, label: "Leadership For Growth" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex-1 flex items-center justify-center gap-2 px-3 py-3"
                    >
                      {item.icon}
                      <span className="text-slate-200 text-xs font-medium text-center leading-tight">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* RIGHT COLUMN — MONIQUE PORTRAIT CARD */}
              <div className="flex items-center justify-center lg:justify-end">
                <div className="relative max-w-sm lg:max-w-md mx-auto w-full">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#C9A24B]/25 via-transparent to-[#9A7A2E]/10 blur-xl -z-10 scale-105" />

                  <div className="relative rounded-2xl border border-[#C9A24B]/55 bg-[#061226] overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.75)]">
                    <div className="absolute top-0 left-0 right-0 h-px bg-gold-metallic z-10" />

                    <button
                      onClick={() => setIsVideoOpen(true)}
                      className="absolute top-4 left-4 z-20 flex items-center gap-2 px-4 py-2 rounded-full bg-[#061226]/85 backdrop-blur-md border border-[#C9A24B]/50 hover:border-[#E9D49A] text-white text-xs font-semibold transition-all duration-200 shadow-lg group/pill"
                    >
                      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-gold-metallic group-hover/pill:scale-110 transition-transform">
                        <Play size={9} className="text-[#061226] ml-0.5" fill="#061226" />
                      </span>
                      Watch Intro
                    </button>

                    <div className="relative h-[400px] sm:h-[420px] max-h-[420px] w-full bg-gradient-to-br from-[#0B1F3A] to-[#061226]">
                      <Image
                        src="/assets/monique-portrait.png"
                        alt="Monique Carter — Founder & CEO, Realty Vision Mastery Academy"
                        fill
                        className="object-cover object-top"
                        priority
                      />
                      <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#061226] via-[#061226]/60 to-transparent" />
                    </div>

                    <div className="absolute bottom-4 right-4 z-10">
                      <div className="bg-[#061226]/90 backdrop-blur-md border border-[#C9A24B]/55 rounded px-4 py-2 text-right shadow-lg">
                        <p
                          className="text-gold-metallic text-sm tracking-wide"
                          style={{ fontFamily: "var(--font-display)" }}
                        >
                          Monique Carter
                        </p>
                        <p className="text-[#E9D49A]/70 text-[10px] tracking-[0.18em] uppercase mt-0.5">
                          Founder &amp; CEO
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-[#C9A24B]/50 rounded-tl-sm" />
                  <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-[#C9A24B]/50 rounded-br-sm" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════
            § 2 — VERIFIED TRACK RECORD BAR (CRISP WHITE #FFFFFF)
        ════════════════════════════════════════════════════════════ */}
        <section className="bg-white border-y border-[#DCE3EC] py-14">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <FadeInUp>
              <p className="text-center text-xs tracking-[0.28em] uppercase font-bold text-[#4A5A70] mb-10">
                Verified Performance Metrics
              </p>
            </FadeInUp>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-y-10 md:gap-y-0 divide-y md:divide-y-0 md:divide-x divide-[#DCE3EC]">
              {VERIFIED_STATS.map((stat, i) => (
                <StatBlock
                  key={stat.label}
                  value={stat.value}
                  label={stat.label}
                  description={stat.description}
                  delay={i * 0.1}
                />
              ))}
            </div>

            <FadeInUp delay={0.4}>
              <p className="text-center text-[#4A5A70] text-[11px] mt-8 tracking-wide">
                * Approx. Total Sales Volume · Figures verified through broker records
              </p>
            </FadeInUp>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════
            § 3 — CORE ECOSYSTEM PILLARS (MIST #F3F6FA)
        ════════════════════════════════════════════════════════════ */}
        <section className="bg-[#F3F6FA] py-24 border-b border-[#DCE3EC]">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <FadeInUp className="text-center mb-16">
              <p className="text-[#9A7A2E] text-[11px] tracking-[0.26em] uppercase font-bold mb-3">
                The Complete Ecosystem
              </p>
              <h2
                className="text-3xl sm:text-4xl md:text-5xl text-[#12233D] leading-tight mb-4"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Three Pillars of{" "}
                <span className="text-gold-metallic">Mastery</span>
              </h2>
              <p className="text-[#4A5A70] text-base sm:text-lg font-medium max-w-2xl mx-auto leading-relaxed">
                An integrated executive education ecosystem built to elevate{" "}
                <span className="text-gold-metallic font-bold">
                  strategy, systems, and market authority
                </span>
                .
              </p>
            </FadeInUp>

            <StaggerContainer className="grid gap-6 md:grid-cols-3">
              <PillarCard
                icon={BookOpen}
                title="Mastery Academy"
                subtitle="Executive Education"
                description="Seven core chapters built on 30+ years of field-tested real estate leadership—from profit modeling to brand authority."
                href="/academy"
                delay={0}
              />
              <PillarCard
                icon={Users}
                title="Courses & Team Coaching"
                subtitle="Skill Building"
                description="Targeted individual courses and live coaching that sharpen lead conversion, luxury positioning, and negotiation mastery."
                href="/courses"
                delay={0.1}
              />
              <PillarCard
                icon={Cpu}
                title="AI & Technology Stack"
                subtitle="Future-Proof Tools"
                description="Curated AI platforms, CRM automation, and digital marketing systems that eliminate busywork and multiply production."
                href="/technology"
                delay={0.2}
              />
            </StaggerContainer>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════
            § 4 — MEET MONIQUE CARTER & VERIFIED CREDENTIALS (WHITE)
        ════════════════════════════════════════════════════════════ */}
        <MeetMoniqueSection surface="white" />

        {/* ════════════════════════════════════════════════════════════
            § 5 — VERIFIED CLIENT TESTIMONIALS (DARK NAVY)
        ════════════════════════════════════════════════════════════ */}
        <TestimonialsSection />

        {/* ════════════════════════════════════════════════════════════
            § 6 — LEAD MAGNET BANNER (DARK NAVY #061226 -> #0B1F3A)
        ════════════════════════════════════════════════════════════ */}
        <section className="relative py-20 overflow-hidden">
          <LuxuryBackdrop />

          <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8">
            <FadeInUp>
              <div className="relative overflow-hidden rounded-xl bg-[#0B1F3A]/90 backdrop-blur-md border border-[#C9A24B]/40 shadow-[0_24px_80px_rgba(6,18,38,0.85)]">
                <div className="absolute top-0 left-0 right-0 h-px bg-gold-metallic" />

                <div className="relative z-10 flex flex-col md:flex-row items-center gap-10 px-8 sm:px-10 py-12">
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 rounded-full bg-gold-metallic flex items-center justify-center shadow-[0_0_40px_rgba(201,162,75,0.35)]">
                      <Download size={32} className="text-[#061226]" strokeWidth={2} />
                    </div>
                  </div>

                  <div className="flex-1 text-center md:text-left">
                    <p className="text-[#E9D49A] text-[11px] tracking-[0.24em] uppercase font-bold mb-2">
                      Free Download
                    </p>
                    <h3
                      className="text-white text-2xl sm:text-3xl mb-3 leading-snug"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      &ldquo;The Vision Gap&rdquo;{" "}
                      <span className="gold-shimmer-text">E-Book &amp; Checklist</span>
                    </h3>
                    <p className="text-slate-300 text-sm leading-relaxed max-w-lg">
                      Discover the hidden gap between where most real estate agents are
                      and where the top 1% operate — and get Monique&apos;s proven
                      framework to close it. Instant download, zero fluff.
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1.5 text-slate-300 text-xs justify-center md:justify-start">
                      {[
                        "30-page executive e-book",
                        "Implementation checklist",
                        "Goal architecture worksheet",
                      ].map((item) => (
                        <li key={item} className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#C9A24B]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex-shrink-0">
                    <button
                      onClick={() => setIsWaitlistOpen(true)}
                      className="group inline-flex items-center gap-2.5 px-8 py-4 btn-gold-shimmer font-bold text-sm rounded whitespace-nowrap"
                    >
                      Download Free Guide
                      <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                    <p className="text-slate-400 text-[11px] text-center mt-2.5">
                      No credit card required
                    </p>
                  </div>
                </div>
              </div>
            </FadeInUp>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

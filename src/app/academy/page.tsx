"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  ArrowRight,
  Headphones,
  ClipboardCheck,
  CheckCircle2,
  ChevronDown,
  User,
  Users,
  RotateCcw,
  Sparkles,
  Bot,
  Award,
  Layers,
  Clock,
  Target,
  BarChart3,
  Crown,
  Video,
  Zap,
  Settings,
  Cpu,
} from "lucide-react";

const CHAPTER_ICONS: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  target: Target,
  chart: BarChart3,
  crown: Crown,
  video: Video,
  zap: Zap,
  settings: Settings,
  cpu: Cpu,
};
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WaitlistModal from "@/components/ui/WaitlistModal";
import IntroVideoModal from "@/components/ui/IntroVideoModal";
import LuxuryBackdrop from "@/components/ui/LuxuryBackdrop";
import MeetMoniqueSection from "@/components/sections/MeetMoniqueSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import { FadeInUp, StaggerContainer } from "@/components/ui/MotionWrapper";
import { ACADEMY_MODULES, siteConfig } from "@/config/siteData";

const LXP_FEATURES = [
  {
    icon: Bot,
    title: "24/7 AI Realty Coach",
    description:
      "Instant strategic guidance trained on Monique Carter's 28+ years of executive real estate methodology.",
  },
  {
    icon: Headphones,
    title: "Audio-Enabled Lessons",
    description:
      "Listen on the road between showings with executive audio mode and 1x / 1.25x / 1.5x playback speeds.",
  },
  {
    icon: Layers,
    title: "Interactive Rubrics & Flipcards",
    description:
      "Reinforce key concepts with click-to-flip cards, quick knowledge checks, and self-assessment rubrics.",
  },
  {
    icon: Award,
    title: "Branded Completion Certificate",
    description:
      "Earn an official Realty Vision Mastery Academy™ certificate upon completing all 7 core modules.",
  },
];

const AUDIENCE_SEGMENTS = [
  {
    icon: User,
    title: "Solo Agents",
    tag: "Production & Consistency",
    description:
      "Replace feast-or-famine months with a repeatable daily operating system, clear GCI targets, and a conversion pipeline you control.",
    outcomes: [
      "Reverse-engineered 90-day GCI plan",
      "Done-for-you sphere & follow-up scripts",
      "Authority positioning in your local market",
    ],
  },
  {
    icon: Users,
    title: "Brokerage Teams",
    tag: "Scale & Standardize",
    description:
      "Onboard agents faster with unified brand messaging, profit-first team structures, and CRM workflows that don't depend on guesswork.",
    outcomes: [
      "Standardized team onboarding playbook",
      "Profit-margin & overhead architecture",
      "Unified lead routing and accountability",
    ],
  },
  {
    icon: RotateCcw,
    title: "Returning Agents",
    tag: "Relaunch With Momentum",
    description:
      "Re-enter the modern market with confidence using updated luxury positioning, digital lead capture, and AI-assisted workflows.",
    outcomes: [
      "Modernized brand & market relaunch plan",
      "30-day database reactivation campaign",
      "Step-by-step tech & AI confidence",
    ],
  },
];

const FAQS = [
  {
    question: "How is Realty Vision Mastery Academy™ structured?",
    answer:
      "The Academy is organized into 7 core executive modules—from Founder's Vision & Profit Modeling to Brand Messaging, GBP/YouTube/VSL, Pipeline Economics, Conversion Workflows, and the Real Estate AI & Tech Stack. Every module includes audio-enabled lessons and interactive knowledge checks.",
  },
  {
    question: "How much time do I need each week?",
    answer:
      "The curriculum is built for active agents and brokers. Lessons are concise and audio-enabled so you can listen on the go, with focused 30–45 minute action assignments to implement directly into your business.",
  },
  {
    question: "When does enrollment open?",
    answer:
      siteConfig.launchMode === "waitlist"
        ? "We are currently in pre-launch priority waitlist mode. Joining the waitlist secures early access and founding member terms before public doors open."
        : "Enrollment is currently open! Click Enroll Now to claim immediate access to the full 7-module curriculum.",
  },
  {
    question: "Do I need prior technical or AI experience for Module 7?",
    answer:
      "Not at all. Module 7 walks you step by step through practical, agent-ready workflows without requiring coding or complex setup.",
  },
];

export default function AcademyPage() {
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [openModuleId, setOpenModuleId] = useState<number | null>(ACADEMY_MODULES[0].id);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const primaryCtaLabel =
    siteConfig.launchMode === "waitlist" ? "Join Priority Waitlist" : "Enroll Now";

  return (
    <>
      <Navbar onOpenWaitlist={() => setIsWaitlistOpen(true)} />
      <WaitlistModal isOpen={isWaitlistOpen} onClose={() => setIsWaitlistOpen(false)} />
      <IntroVideoModal isOpen={isVideoOpen} onClose={() => setIsVideoOpen(false)} />

      <main className="bg-[#061226]">
        {/* ════════════════════════════════════════════════════════════
            HERO — DARK NAVY + SPOTLIGHT #glow + VSL
        ════════════════════════════════════════════════════════════ */}
        <section className="relative overflow-hidden pt-12 pb-16 lg:pt-16 lg:pb-20 border-b border-[#C9A24B]/20">
          <LuxuryBackdrop enableSpotlight />

          <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#C9A24B]/40 bg-white/5 backdrop-blur-md mb-5">
                <Sparkles size={13} className="text-[#E9D49A]" />
                <span className="text-[#E9D49A] text-[11px] font-bold tracking-[0.22em] uppercase">
                  Realty Vision Mastery Academy™
                </span>
              </div>

              <h1
                className="uppercase leading-[1.04] text-4xl sm:text-5xl lg:text-6xl mb-5"
                style={{ fontFamily: "var(--font-display)" }}
              >
                <span className="text-white">Scale Your </span>
                <span className="gold-shimmer-text">Results</span>
                <span className="block text-white text-2xl sm:text-3xl lg:text-4xl normal-case mt-2 tracking-tight">
                  The Complete 7-Chapter Executive Operating System
                </span>
              </h1>

              <p className="text-slate-200 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-8">
                Built on 28+ years of real estate leadership and $643M+ in sales
                volume—master profit modeling, authority branding, and predictable
                client conversion.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <button
                  onClick={() => setIsWaitlistOpen(true)}
                  className="group inline-flex items-center gap-2.5 px-8 py-4 rounded btn-gold-shimmer font-bold text-sm"
                >
                  {primaryCtaLabel}
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <a
                  href="#syllabus"
                  className="inline-flex items-center gap-2 px-7 py-4 rounded border border-[#C9A24B]/45 bg-white/5 backdrop-blur-md text-[#E9D49A] font-semibold text-sm hover:border-[#E9D49A] hover:bg-white/10 transition-all duration-200"
                >
                  Inspect 7-Chapter Syllabus
                </a>
              </div>
            </div>

            {/* 16:9 VSL Showcase */}
            <div className="relative max-w-4xl mx-auto">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#E9D49A]/25 via-[#C9A24B]/15 to-[#9A7A2E]/25 blur-xl pointer-events-none" />
              <div className="relative rounded-2xl border border-[#C9A24B]/55 bg-[#061226]/90 backdrop-blur-md overflow-hidden shadow-[0_28px_80px_rgba(0,0,0,0.8)]">
                <div className="h-px w-full bg-gold-metallic" />
                <div className="relative aspect-video w-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#0B1F3A] via-[#061226] to-[#061226]">
                  <button
                    onClick={() => setIsVideoOpen(true)}
                    aria-label="Play Academy VSL Briefing"
                    className="relative z-10 group flex flex-col items-center gap-4"
                  >
                    <span className="w-20 h-20 rounded-full bg-gold-metallic flex items-center justify-center shadow-[0_0_44px_rgba(201,162,75,0.45)] group-hover:scale-105 transition-transform duration-200">
                      <Play size={28} className="text-[#061226] ml-1" fill="#061226" />
                    </span>
                    <div>
                      <p className="text-[#E9D49A] text-xs font-bold tracking-[0.22em] uppercase">
                        Executive Briefing · VSL
                      </p>
                      <p
                        className="text-white text-xl sm:text-2xl mt-1"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        Inside the Realty Vision Mastery Method
                      </p>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════
            INSIDE THE ACADEMY EXPERIENCE — LXP STRIP (CRISP WHITE #FFFFFF)
        ════════════════════════════════════════════════════════════ */}
        <section className="py-16 bg-white border-b border-[#DCE3EC]">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-[#9A7A2E] text-xs tracking-[0.25em] uppercase font-bold mb-2">
                  Inside the Academy Experience
                </p>
                <h2
                  className="text-3xl sm:text-4xl text-[#12233D]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Built for{" "}
                  <span className="gold-shimmer-text">Executive Execution</span>
                </h2>
              </div>

              <Link
                href="/portal"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded border border-[#C9A24B] bg-[#0B1F3A] hover:bg-[#12233D] text-[#E9D49A] text-xs font-bold uppercase tracking-wider transition-colors self-start md:self-auto"
              >
                Preview Student Portal →
              </Link>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {LXP_FEATURES.map((feat, idx) => {
                const Icon = feat.icon;
                return (
                  <FadeInUp key={feat.title} delay={idx * 0.08}>
                    <div className="relative rounded-xl border border-[#DCE3EC] bg-[#F3F6FA] hover:border-[#C9A24B]/60 hover:shadow-[0_12px_40px_-12px_rgba(201,162,75,0.25)] hover:-translate-y-0.5 p-6 h-full transition-all duration-300">
                      <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-[#C9A24B]/50 to-transparent" />
                      <div className="w-10 h-10 rounded-lg bg-[#0B1F3A] flex items-center justify-center mb-4">
                        <Icon size={18} className="text-[#E9D49A]" />
                      </div>
                      <h3
                        className="text-lg text-[#12233D] mb-2"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {feat.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#4A5A70] leading-relaxed">
                        {feat.description}
                      </p>
                    </div>
                  </FadeInUp>
                );
              })}
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════
            7-CHAPTER SYLLABUS ACCORDION (MIST #F3F6FA)
        ════════════════════════════════════════════════════════════ */}
        <section id="syllabus" className="py-20 bg-[#F3F6FA] border-b border-[#DCE3EC]">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <FadeInUp className="text-center mb-14">
              <p className="text-[#9A7A2E] text-xs tracking-[0.25em] uppercase font-bold mb-3">
                Curriculum Syllabus
              </p>
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl text-[#12233D] mb-4"
                style={{ fontFamily: "var(--font-display)" }}
              >
                7 Core{" "}
                <span className="gold-shimmer-text">Mastery Chapters</span>
              </h2>
              <p className="text-[#4A5A70] max-w-2xl mx-auto text-sm sm:text-base">
                Expand any chapter below to inspect its lessons, audio format,
                and practical action assignment deliverables.
              </p>
            </FadeInUp>

            <div className="space-y-4">
              {ACADEMY_MODULES.map((mod) => {
                const isOpen = openModuleId === mod.id;
                const ChapterIcon = CHAPTER_ICONS[mod.icon] ?? Target;
                return (
                  <div
                    key={mod.id}
                    className={[
                      "relative rounded-xl border bg-white transition-all duration-200 overflow-hidden",
                      isOpen
                        ? "border-[#C9A24B] shadow-[0_14px_38px_rgba(11,31,58,0.08)]"
                        : "border-[#DCE3EC] hover:border-[#C9A24B]/60",
                    ].join(" ")}
                  >
                    <button
                      onClick={() => setOpenModuleId(isOpen ? null : mod.id)}
                      aria-expanded={isOpen}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="w-11 h-11 rounded-lg bg-[#0B1F3A] border border-[#C9A24B]/40 flex items-center justify-center flex-shrink-0">
                          <ChapterIcon size={20} className="text-[#E9D49A]" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span className="text-[#9A7A2E] text-[10px] font-bold tracking-[0.22em] uppercase">
                              Chapter 0{mod.id}
                            </span>
                            {mod.hasAudio && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#F3F6FA] border border-[#DCE3EC] text-[#12233D] text-[10px] font-semibold">
                                <Headphones size={10} className="text-[#9A7A2E]" />
                                Audio-Enabled
                              </span>
                            )}
                            {mod.hasAssignment && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-red-50 border border-red-200 text-[#b91c1c] text-[10px] font-semibold">
                                <ClipboardCheck size={10} />
                                Action Assignment
                              </span>
                            )}
                          </div>
                          <h3
                            className="text-[#12233D] text-lg sm:text-xl leading-snug"
                            style={{ fontFamily: "var(--font-display)" }}
                          >
                            {mod.title}
                          </h3>
                        </div>
                      </div>

                      <ChevronDown
                        size={20}
                        className={[
                          "text-[#9A7A2E] flex-shrink-0 transition-transform duration-200",
                          isOpen ? "rotate-180" : "",
                        ].join(" ")}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6 pt-3 border-t border-[#DCE3EC]">
                            <p className="text-[#9A7A2E] text-xs font-bold uppercase tracking-[0.18em] mb-2">
                              {mod.subtitle}
                            </p>
                            <p className="text-[#4A5A70] text-sm leading-relaxed mb-5">
                              {mod.description}
                            </p>
                            <ul className="space-y-2.5 mb-5">
                              {mod.subLessons.map((sub) => (
                                <li
                                  key={sub.id}
                                  className="flex items-center justify-between gap-3 text-sm text-[#12233D] bg-[#F3F6FA] border border-[#DCE3EC] rounded-lg px-4 py-2.5"
                                >
                                  <div className="flex items-center gap-2.5 min-w-0">
                                    <CheckCircle2
                                      size={15}
                                      className="text-[#C9A24B] flex-shrink-0"
                                    />
                                    <span className="truncate font-medium">{sub.title}</span>
                                  </div>
                                  <span className="inline-flex items-center gap-1 text-xs text-[#4A5A70] flex-shrink-0">
                                    <Clock size={12} className="text-[#9A7A2E]" />
                                    {sub.duration}
                                  </span>
                                </li>
                              ))}
                            </ul>
                            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#DCE3EC]">
                              <span className="text-xs text-[#4A5A70]">
                                {mod.hidePricing
                                  ? "Educational technology curriculum · Zero external pricing inside"
                                  : "Included in full Academy membership"}
                              </span>
                              <button
                                onClick={() => setIsWaitlistOpen(true)}
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded btn-gold-shimmer font-bold text-xs uppercase tracking-wider"
                              >
                                {primaryCtaLabel}
                                <ArrowRight size={13} />
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════
            TARGET AUDIENCE (CRISP WHITE #FFFFFF)
        ════════════════════════════════════════════════════════════ */}
        <section className="py-20 bg-white border-b border-[#DCE3EC]">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <FadeInUp className="text-center mb-14">
              <p className="text-[#9A7A2E] text-xs tracking-[0.25em] uppercase font-bold mb-3">
                Executive Outcomes
              </p>
              <h2
                className="text-3xl sm:text-4xl text-[#12233D]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Who This Academy Is{" "}
                <span className="gold-shimmer-text">Built For</span>
              </h2>
            </FadeInUp>

            <StaggerContainer className="grid gap-6 md:grid-cols-3">
              {AUDIENCE_SEGMENTS.map((seg, idx) => {
                const Icon = seg.icon;
                return (
                  <FadeInUp key={seg.title} delay={idx * 0.1}>
                    <div className="rounded-xl bg-[#F3F6FA] border border-[#DCE3EC] hover:border-[#C9A24B] p-7 h-full flex flex-col transition-colors">
                      <div className="w-11 h-11 rounded-lg bg-white border border-[#DCE3EC] flex items-center justify-center mb-5">
                        <Icon size={20} className="text-[#9A7A2E]" />
                      </div>
                      <p className="text-[#9A7A2E] text-[10px] font-bold uppercase tracking-[0.22em] mb-1.5">
                        {seg.tag}
                      </p>
                      <h3
                        className="text-xl text-[#12233D] mb-3"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {seg.title}
                      </h3>
                      <p className="text-[#4A5A70] text-sm leading-relaxed mb-5 flex-1">
                        {seg.description}
                      </p>
                      <ul className="space-y-2 pt-4 border-t border-[#DCE3EC]">
                        {seg.outcomes.map((item) => (
                          <li key={item} className="flex items-center gap-2 text-xs text-[#12233D]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#C9A24B]" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </FadeInUp>
                );
              })}
            </StaggerContainer>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════
            MEET MONIQUE CARTER & VERIFIED CREDENTIALS (MIST)
        ════════════════════════════════════════════════════════════ */}
        <MeetMoniqueSection surface="mist" />

        {/* ════════════════════════════════════════════════════════════
            VERIFIED CLIENT TESTIMONIALS (DARK NAVY)
        ════════════════════════════════════════════════════════════ */}
        <TestimonialsSection />

        {/* ════════════════════════════════════════════════════════════
            FAQ ACCORDION (MIST #F3F6FA)
        ════════════════════════════════════════════════════════════ */}
        <section className="py-20 bg-[#F3F6FA] border-t border-[#DCE3EC]">
          <div className="max-w-3xl mx-auto px-6 lg:px-8">
            <FadeInUp className="text-center mb-12">
              <p className="text-[#9A7A2E] text-xs tracking-[0.25em] uppercase font-bold mb-3">
                Questions &amp; Answers
              </p>
              <h2
                className="text-3xl sm:text-4xl text-[#12233D]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Frequently Asked{" "}
                <span className="gold-shimmer-text">Questions</span>
              </h2>
            </FadeInUp>

            <div className="space-y-3">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={faq.question}
                    className="rounded-xl border border-[#DCE3EC] bg-white overflow-hidden"
                  >
                    <button
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left"
                    >
                      <span className="text-[#12233D] font-semibold text-sm sm:text-base">
                        {faq.question}
                      </span>
                      <ChevronDown
                        size={18}
                        className={[
                          "text-[#9A7A2E] flex-shrink-0 transition-transform duration-200",
                          isOpen ? "rotate-180" : "",
                        ].join(" ")}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-5 pt-2 text-[#4A5A70] text-sm leading-relaxed border-t border-[#DCE3EC]">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

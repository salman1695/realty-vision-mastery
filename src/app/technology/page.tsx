"use client";

import { useState } from "react";
import {
  Play,
  ArrowRight,
  Cpu,
  Zap,
  PhoneCall,
  CheckCircle2,
  XCircle,
  TrendingUp,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WaitlistModal from "@/components/ui/WaitlistModal";
import IntroVideoModal from "@/components/ui/IntroVideoModal";
import LuxuryBackdrop from "@/components/ui/LuxuryBackdrop";
import { FadeInUp } from "@/components/ui/MotionWrapper";

interface DemoTab {
  id: string;
  label: string;
  badge: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  headline: string;
  summary: string;
  videoTitle: string;
  videoDuration: string;
  features: string[];
}

const DEMO_TABS: DemoTab[] = [
  {
    id: "legion-system",
    label: "1. Overall Legion System",
    badge: "Full Command Center",
    icon: Cpu,
    headline: "Unified AI Operating System for Modern Brokerages & Agents",
    summary:
      "See how Legion AI connects lead capture, CRM nurturing, automated follow-up, and appointment booking inside a single executive dashboard—eliminating disconnected tools.",
    videoTitle: "Legion AI: Complete Architecture Walkthrough",
    videoDuration: "04:15 Demo",
    features: [
      "Centralized pipeline with real-time lead scoring",
      "Automated SMS, email, and voicemail drop sequences",
      "Zero-friction CRM syncing across every lead source",
      "Executive ROI & conversion analytics at a glance",
    ],
  },
  {
    id: "speed-to-lead",
    label: "2. Speed-to-Lead Conversion Engine",
    badge: "Under 30 Seconds",
    icon: Zap,
    headline: "Instant Multi-Channel Response Before Competitors React",
    summary:
      "78% of clients work with the first agent who responds. Legion AI engages inbound portal, ad, and website leads within seconds with natural, personalized qualification.",
    videoTitle: "Speed-to-Lead Conversion Engine in Action",
    videoDuration: "03:40 Demo",
    features: [
      "Sub-30-second instant SMS & conversational outreach",
      "Smart buyer/seller intent qualification questions",
      "Automatic warm-transfer when a prospect is ready",
      "24/7 after-hours coverage without extra staff",
    ],
  },
  {
    id: "missed-call-ai",
    label: "3. Missed-Call AI Assistant & Scheduler",
    badge: "Zero Lost Calls",
    icon: PhoneCall,
    headline: "Turn Every Missed Call Into a Booked Consultation",
    summary:
      "When you're at a showing or closing table, Legion AI instantly texts missed callers, answers property or service questions, and books directly onto your calendar.",
    videoTitle: "Missed-Call AI Assistant & Calendar Booking",
    videoDuration: "03:10 Demo",
    features: [
      "Instant missed-call text-back within seconds",
      "Two-way calendar availability & self-scheduling",
      "Automated appointment reminders to cut no-shows",
      "Full call & transcript log inside your CRM",
    ],
  },
];

export default function TechnologyPage() {
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [activeTabId, setActiveTabId] = useState<string>(DEMO_TABS[0].id);

  const activeTab = DEMO_TABS.find((t) => t.id === activeTabId) ?? DEMO_TABS[0];
  const ActiveIcon = activeTab.icon;

  return (
    <>
      <Navbar onOpenWaitlist={() => setIsWaitlistOpen(true)} />
      <WaitlistModal isOpen={isWaitlistOpen} onClose={() => setIsWaitlistOpen(false)} />
      <IntroVideoModal isOpen={isVideoOpen} onClose={() => setIsVideoOpen(false)} />

      <main className="bg-[#061226]">
        {/* ════════════════════════════════════════════════════════════
            HERO — DARK NAVY
        ════════════════════════════════════════════════════════════ */}
        <section className="relative overflow-hidden pt-12 pb-16 border-b border-[#C9A24B]/20">
          <LuxuryBackdrop enableSpotlight />

          <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#C9A24B]/40 bg-white/5 backdrop-blur-md mb-5">
              <Cpu size={13} className="text-[#E9D49A]" />
              <span className="text-[#E9D49A] text-[11px] font-bold tracking-[0.22em] uppercase">
                Maurice&apos;s AI &amp; Tech Stack
              </span>
            </div>

            <h1
              className="text-4xl sm:text-5xl lg:text-6xl uppercase text-white leading-[1.05] mb-5"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Real Estate Business{" "}
              <span className="gold-shimmer-text">Technology Stack</span>
              <span className="block text-xl sm:text-2xl text-[#E9D49A] tracking-widest mt-2">
                POWERED BY LEGION AI
              </span>
            </h1>

            <p className="text-slate-200 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-8">
              Eliminate missed calls, slow follow-up, and manual busywork with
              the exact AI automation stack built to capture, qualify, and book
              high-intent clients around the clock.
            </p>

            <button
              onClick={() => setIsWaitlistOpen(true)}
              className="group inline-flex items-center gap-2.5 px-8 py-4 rounded btn-gold-shimmer font-bold text-sm"
            >
              Book a Live Tech Demo
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════
            3-TAB DEMO SWITCHER (MIST #F3F6FA)
        ════════════════════════════════════════════════════════════ */}
        <section className="py-20 bg-[#F3F6FA] border-b border-[#DCE3EC]">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <FadeInUp className="text-center mb-10">
              <p className="text-[#9A7A2E] text-xs font-bold uppercase tracking-[0.25em] mb-2">
                Interactive System Preview
              </p>
              <h2
                className="text-3xl sm:text-4xl text-[#12233D]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Explore the{" "}
                <span className="gold-shimmer-text">3 Core Engines</span>
              </h2>
            </FadeInUp>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10">
              {DEMO_TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = tab.id === activeTab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTabId(tab.id)}
                    className={[
                      "p-4 rounded-xl border text-left transition-all duration-200 flex items-center gap-3",
                      isActive
                        ? "bg-[#0B1F3A] border-[#C9A24B] text-white shadow-[0_12px_30px_rgba(11,31,58,0.18)]"
                        : "bg-white border-[#DCE3EC] text-[#12233D] hover:border-[#C9A24B]",
                    ].join(" ")}
                  >
                    <div
                      className={[
                        "w-9 h-9 rounded flex items-center justify-center flex-shrink-0",
                        isActive ? "bg-gold-metallic text-[#061226]" : "bg-[#F3F6FA] text-[#9A7A2E]",
                      ].join(" ")}
                    >
                      <Icon size={18} />
                    </div>
                    <div className="min-w-0">
                      <div
                        className={[
                          "text-[10px] uppercase tracking-wider font-bold",
                          isActive ? "text-[#E9D49A]" : "text-[#9A7A2E]",
                        ].join(" ")}
                      >
                        {tab.badge}
                      </div>
                      <div className="text-sm font-semibold truncate">{tab.label}</div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <div className="rounded-2xl border border-[#C9A24B]/50 bg-[#061226] overflow-hidden shadow-[0_24px_70px_rgba(11,31,58,0.22)]">
                  <div className="h-px w-full bg-gold-metallic" />
                  <div className="relative aspect-video w-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#0B1F3A] via-[#061226] to-[#061226]">
                    <button
                      onClick={() => setIsVideoOpen(true)}
                      aria-label={`Play ${activeTab.videoTitle}`}
                      className="relative z-10 group flex flex-col items-center gap-4"
                    >
                      <span className="w-18 h-18 rounded-full bg-gold-metallic flex items-center justify-center shadow-[0_0_36px_rgba(201,162,75,0.45)] group-hover:scale-105 transition-transform">
                        <Play size={24} className="text-[#061226] ml-1" fill="#061226" />
                      </span>
                      <div>
                        <span className="inline-block px-3 py-0.5 rounded-full bg-white/10 border border-[#C9A24B]/40 text-[#E9D49A] text-[11px] font-semibold mb-2">
                          {activeTab.videoDuration}
                        </span>
                        <p
                          className="text-white text-lg sm:text-xl"
                          style={{ fontFamily: "var(--font-display)" }}
                        >
                          {activeTab.videoTitle}
                        </p>
                      </div>
                    </button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-xl border border-[#DCE3EC] bg-white p-7 shadow-sm">
                  <div className="inline-flex items-center gap-2 text-[#9A7A2E] text-xs font-bold uppercase tracking-[0.2em] mb-3">
                    <ActiveIcon size={15} />
                    {activeTab.badge}
                  </div>
                  <h3
                    className="text-2xl text-[#12233D] mb-3 leading-snug"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {activeTab.headline}
                  </h3>
                  <p className="text-[#4A5A70] text-sm leading-relaxed mb-6">
                    {activeTab.summary}
                  </p>
                  <ul className="space-y-3 mb-7">
                    {activeTab.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-[#12233D]">
                        <CheckCircle2
                          size={16}
                          className="text-[#C9A24B] flex-shrink-0 mt-0.5"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => setIsWaitlistOpen(true)}
                    className="w-full py-3.5 rounded btn-gold-shimmer font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2"
                  >
                    Book a Live Tech Demo
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════
            ROI COMPARISON CARDS (CRISP WHITE #FFFFFF)
        ════════════════════════════════════════════════════════════ */}
        <section className="py-20 bg-white">
          <div className="max-w-5xl mx-auto px-6 lg:px-8">
            <FadeInUp className="text-center mb-12">
              <p className="text-[#9A7A2E] text-xs font-bold uppercase tracking-[0.25em] mb-2">
                Operational Impact
              </p>
              <h2
                className="text-3xl sm:text-4xl text-[#12233D]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Why Top Producers{" "}
                <span className="gold-shimmer-text">Automate First</span>
              </h2>
            </FadeInUp>

            <div className="grid gap-6 md:grid-cols-2 mb-12">
              <FadeInUp>
                <div className="relative rounded-xl bg-[#F3F6FA] border border-[#DCE3EC] hover:border-[#C9A24B]/60 hover:shadow-[0_12px_40px_-12px_rgba(201,162,75,0.25)] transition-all duration-300 p-7 h-full">
                  <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-[#C9A24B]/50 to-transparent" />
                  <p className="text-[#4A5A70] text-xs font-bold uppercase tracking-[0.2em] mb-2">
                    Traditional Approach
                  </p>
                  <h3
                    className="text-xl text-[#12233D] mb-5"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Manual Follow-Up &amp; Disconnected Tools
                  </h3>
                  <ul className="space-y-3 text-sm text-[#4A5A70]">
                    {[
                      "Hours of delay replying to new inquiries",
                      "Missed calls during showings go to competitors",
                      "Inconsistent follow-up after week one",
                      "Paying for 5+ separate, unlinked subscriptions",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <XCircle size={16} className="text-[#b91c1c] flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeInUp>

              <FadeInUp delay={0.1}>
                <div className="rounded-xl bg-[#0B1F3A] border border-[#C9A24B]/50 p-7 h-full text-white shadow-[0_20px_50px_rgba(11,31,58,0.16)]">
                  <div className="inline-flex items-center gap-1.5 text-[#E9D49A] text-xs font-bold uppercase tracking-[0.2em] mb-2">
                    <TrendingUp size={14} />
                    Legion AI Advantage
                  </div>
                  <h3
                    className="text-xl text-white mb-5"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Automated Speed-to-Lead &amp; Booking
                  </h3>
                  <ul className="space-y-3 text-sm text-slate-200">
                    {[
                      "Sub-30-second engagement on every new lead",
                      "Missed-call AI texts back and books appointments",
                      "12-month automated nurture keeps pipeline warm",
                      "All-in-one executive dashboard built for agents",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 size={16} className="text-[#E9D49A] flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeInUp>
            </div>

            <div className="text-center">
              <button
                onClick={() => setIsWaitlistOpen(true)}
                className="group inline-flex items-center gap-2.5 px-8 py-4 rounded bg-[#b91c1c] hover:bg-[#dc2626] text-white font-bold text-sm transition-colors"
              >
                Book a Live Tech Demo
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

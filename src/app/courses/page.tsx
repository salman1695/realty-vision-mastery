"use client";

import { useState } from "react";
import {
  ArrowRight,
  Clock,
  Award,
  Users,
  Briefcase,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WaitlistModal from "@/components/ui/WaitlistModal";
import LuxuryBackdrop from "@/components/ui/LuxuryBackdrop";
import { FadeInUp, StaggerContainer } from "@/components/ui/MotionWrapper";
import { COURSES, siteConfig } from "@/config/siteData";

const LEVEL_BADGE_COLORS: Record<string, string> = {
  Beginner: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Intermediate: "border-[#C9A24B]/40 bg-[#F3F6FA] text-[#9A7A2E]",
  Advanced: "border-red-200 bg-red-50 text-[#b91c1c]",
  Executive: "border-purple-200 bg-purple-50 text-purple-700",
};

export default function CoursesPage() {
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);

  return (
    <>
      <Navbar onOpenWaitlist={() => setIsWaitlistOpen(true)} />
      <WaitlistModal isOpen={isWaitlistOpen} onClose={() => setIsWaitlistOpen(false)} />

      <main className="bg-[#061226]">
        {/* ════════════════════════════════════════════════════════════
            HERO (DARK NAVY)
        ════════════════════════════════════════════════════════════ */}
        <section className="relative overflow-hidden pt-12 pb-16 border-b border-[#C9A24B]/20">
          <LuxuryBackdrop enableSpotlight />

          <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#C9A24B]/40 bg-white/5 backdrop-blur-md mb-5">
              <Sparkles size={13} className="text-[#E9D49A]" />
              <span className="text-[#E9D49A] text-[11px] font-bold tracking-[0.22em] uppercase">
                Targeted Skill Mastery
              </span>
            </div>

            <h1
              className="text-4xl sm:text-5xl lg:text-6xl uppercase text-white leading-[1.05] mb-5"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Individual{" "}
              <span className="gold-shimmer-text">Courses</span> &amp; Coaching
            </h1>
            <p className="text-slate-200 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-8">
              High-impact, standalone training modules engineered for immediate
              field execution—plus private executive mentorship and brokerage
              team licensing.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => setIsWaitlistOpen(true)}
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded btn-gold-shimmer font-bold text-sm"
              >
                Request Priority Access
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href="#coaching"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded border border-[#C9A24B]/45 bg-white/5 backdrop-blur-md text-[#E9D49A] font-semibold text-sm hover:border-[#E9D49A] hover:bg-white/10 transition-all"
              >
                Team &amp; 1-on-1 Coaching
              </a>
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════
            MICRO-COURSES GRID (CRISP WHITE #FFFFFF)
        ════════════════════════════════════════════════════════════ */}
        <section className="py-20 bg-white border-b border-[#DCE3EC]">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <FadeInUp className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div>
                <p className="text-[#9A7A2E] text-xs font-bold uppercase tracking-[0.24em] mb-2">
                  On-Demand Catalog
                </p>
                <h2
                  className="text-3xl sm:text-4xl text-[#12233D]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Standalone{" "}
                  <span className="gold-shimmer-text">Development Modules</span>
                </h2>
              </div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#4A5A70]">
                {COURSES.length} Executive Courses Available
              </span>
            </FadeInUp>

            <StaggerContainer className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {COURSES.map((course, idx) => {
                const displayPrice = siteConfig.showPricing
                  ? `$${course.price ?? siteConfig.singleCoursePrice}`
                  : "Waitlist Open";

                return (
                  <FadeInUp key={course.id} delay={idx * 0.08}>
                    <div className="relative rounded-xl bg-[#F3F6FA] border border-[#DCE3EC] hover:border-[#C9A24B]/60 hover:-translate-y-1 transition-all duration-300 p-7 h-full flex flex-col shadow-sm hover:shadow-[0_12px_40px_-12px_rgba(201,162,75,0.25)]">
                      <div className="absolute top-0 left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-[#C9A24B] to-transparent" />

                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span
                          className={[
                            "px-2.5 py-1 rounded text-[11px] font-semibold border",
                            LEVEL_BADGE_COLORS[course.level] ??
                              "border-[#C9A24B]/30 text-[#9A7A2E]",
                          ].join(" ")}
                        >
                          {course.level}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs text-[#4A5A70]">
                          <Clock size={13} className="text-[#9A7A2E]" />
                          {course.duration}
                        </span>
                      </div>

                      <h3
                        className="text-xl text-[#12233D] mb-2.5 leading-snug"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {course.title}
                      </h3>
                      <p className="text-[#4A5A70] text-sm leading-relaxed mb-5 flex-1">
                        {course.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {course.topics.map((topic) => (
                          <span
                            key={topic}
                            className="px-2.5 py-1 rounded-sm bg-white border border-[#DCE3EC] text-[#12233D] text-[11px]"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>

                      <div className="pt-4 border-t border-[#DCE3EC] flex items-center justify-between gap-3">
                        <div>
                          <div className="text-[10px] uppercase tracking-wider text-[#4A5A70]">
                            {siteConfig.showPricing ? "Single Course" : "Pre-Launch Status"}
                          </div>
                          <div className="text-[#9A7A2E] font-bold text-base">
                            {displayPrice}
                          </div>
                        </div>

                        <button
                          onClick={() => setIsWaitlistOpen(true)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#0B1F3A] hover:bg-[#12233D] text-white text-xs font-bold uppercase tracking-wider transition-colors"
                        >
                          {siteConfig.showPricing ? "Enroll" : "Join Waitlist"}
                          <ArrowRight size={13} />
                        </button>
                      </div>
                    </div>
                  </FadeInUp>
                );
              })}
            </StaggerContainer>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════
            #coaching — MIST #F3F6FA
        ════════════════════════════════════════════════════════════ */}
        <section id="coaching" className="py-20 bg-[#F3F6FA]">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <FadeInUp className="text-center mb-14">
              <p className="text-[#9A7A2E] text-xs tracking-[0.25em] uppercase font-bold mb-3">
                Private Advisory &amp; Enterprise
              </p>
              <h2
                className="text-3xl sm:text-4xl text-[#12233D] mb-4"
                style={{ fontFamily: "var(--font-display)" }}
              >
                1-on-1 Executive Mentorship &amp;{" "}
                <span className="gold-shimmer-text">Brokerage Licensing</span>
              </h2>
              <p className="text-[#4A5A70] max-w-2xl mx-auto text-sm sm:text-base">
                Partner directly with Realty Vision Mastery leadership for custom
                brokerage rollouts, team accountability, and private strategic coaching.
              </p>
            </FadeInUp>

            <div className="grid gap-8 md:grid-cols-2">
              <FadeInUp>
                <div className="rounded-xl bg-white border border-[#DCE3EC] hover:border-[#C9A24B] p-8 h-full flex flex-col shadow-sm">
                  <div className="w-12 h-12 rounded-lg bg-[#F3F6FA] border border-[#DCE3EC] flex items-center justify-center mb-5">
                    <Award size={22} className="text-[#9A7A2E]" />
                  </div>
                  <p className="text-[#9A7A2E] text-xs font-bold uppercase tracking-[0.2em] mb-1.5">
                    Private Advisory
                  </p>
                  <h3
                    className="text-2xl text-[#12233D] mb-3"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    1-on-1 Executive Mentorship
                  </h3>
                  <p className="text-[#4A5A70] text-sm leading-relaxed mb-6">
                    Direct strategic guidance for top-producing agents and
                    managing brokers ready to break through income ceilings and
                    build enterprise-level operations.
                  </p>
                  <ul className="space-y-2.5 mb-8 flex-1">
                    {[
                      "Bi-weekly private strategy & P&L review",
                      "Custom 90-day market domination roadmap",
                      "Direct feedback on listing & luxury positioning",
                    ].map((pt) => (
                      <li key={pt} className="flex items-center gap-2.5 text-sm text-[#12233D]">
                        <CheckCircle2 size={15} className="text-[#C9A24B] flex-shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => setIsWaitlistOpen(true)}
                    className="w-full py-3.5 rounded btn-gold-shimmer font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2"
                  >
                    Apply for 1-on-1 Mentorship
                    <ArrowRight size={15} />
                  </button>
                </div>
              </FadeInUp>

              <FadeInUp delay={0.1}>
                <div className="rounded-xl bg-[#0B1F3A] border border-[#C9A24B]/45 p-8 h-full flex flex-col text-white shadow-[0_20px_50px_rgba(11,31,58,0.18)]">
                  <div className="w-12 h-12 rounded-lg bg-white/10 border border-[#C9A24B]/35 flex items-center justify-center mb-5">
                    <Briefcase size={22} className="text-[#E9D49A]" />
                  </div>
                  <p className="text-[#E9D49A] text-xs font-bold uppercase tracking-[0.2em] mb-1.5">
                    Enterprise &amp; Teams
                  </p>
                  <h3
                    className="text-2xl text-white mb-3"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Brokerage Bulk Licensing
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    Equip your entire office or team with unified training,
                    onboarding standards, and seat-based Academy licensing at
                    preferred brokerage rates.
                  </p>
                  <ul className="space-y-2.5 mb-8 flex-1">
                    {[
                      "Multi-seat Portal access for 10 to 250+ agents",
                      "Dedicated live team coaching & Q&A workshops",
                      "Brokerage-wide completion & progress tracking",
                    ].map((pt) => (
                      <li key={pt} className="flex items-center gap-2.5 text-sm text-slate-200">
                        <Users size={15} className="text-[#E9D49A] flex-shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => setIsWaitlistOpen(true)}
                    className="w-full py-3.5 rounded bg-[#b91c1c] hover:bg-[#dc2626] text-white font-bold text-sm uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
                  >
                    Inquire About Team Licensing
                    <ArrowRight size={15} />
                  </button>
                </div>
              </FadeInUp>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

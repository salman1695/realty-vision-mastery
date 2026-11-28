"use client";

import Image from "next/image";
import { Award, TrendingUp, ShieldCheck, GraduationCap, PlayCircle } from "lucide-react";
import { FadeInUp } from "@/components/ui/MotionWrapper";

interface MeetMoniqueSectionProps {
  /** Alternate between Crisp White and Mist Light backgrounds */
  surface?: "white" | "mist";
}

const CREDENTIAL_PILLS = [
  {
    icon: TrendingUp,
    highlight: "$643M+",
    text: "Approx. Total Sales Volume",
  },
  {
    icon: Award,
    highlight: "3,572+",
    text: "Closed Transactions Since 1995",
  },
  {
    icon: GraduationCap,
    highlight: "Certified HUD Instructor",
    text: "& eXp Realty Leader",
  },
  {
    icon: ShieldCheck,
    highlight: "Michigan State-Mandated",
    text: "Real Estate Coach",
  },
];

export default function MeetMoniqueSection({
  surface = "mist",
}: MeetMoniqueSectionProps) {
  const bgCls = surface === "white" ? "bg-white" : "bg-[#F3F6FA]";
  const cardBgCls = surface === "white" ? "bg-[#F3F6FA]" : "bg-white";

  return (
    <section className={`${bgCls} py-20 border-y border-[#DCE3EC]`}>
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* ── Left Column: Portrait + Trust Badges ── */}
          <FadeInUp className="lg:col-span-5">
            <div className="relative max-w-sm mx-auto">
              <div className="relative rounded-2xl border-2 border-[#C9A24B]/60 bg-[#061226] overflow-hidden shadow-[0_24px_60px_rgba(11,31,58,0.18)]">
                <div className="h-1 w-full bg-gold-metallic" />
                <div className="relative aspect-[4/4.6] w-full">
                  <Image
                    src="/assets/monique-portrait.png"
                    alt="Monique Carter — Founder & CEO, Realty Vision Mastery Academy"
                    fill
                    className="object-cover object-top"
                  />
                  <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#061226] via-[#061226]/50 to-transparent" />
                </div>
                <div className="px-5 py-4 bg-[#061226] border-t border-[#C9A24B]/30 flex items-center justify-between">
                  <div>
                    <p
                      className="text-gold-metallic text-base font-semibold"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      Monique Carter
                    </p>
                    <p className="text-slate-300 text-[11px] uppercase tracking-[0.18em]">
                      Founder &amp; Executive Coach
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-[#0B1F3A] border border-[#C9A24B]/40 text-[#E9D49A] text-[10px] font-bold uppercase tracking-wider">
                    30+ Yrs
                  </span>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="flex items-center gap-2 rounded-xl bg-[#061226] border border-[#C9A24B]/40 px-3.5 py-2.5 text-white shadow-sm">
                  <PlayCircle size={16} className="text-[#E9D49A] flex-shrink-0" />
                  <span className="text-[11px] font-semibold leading-tight">
                    88,000+ Viral Video Views
                  </span>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-[#061226] border border-[#C9A24B]/40 px-3.5 py-2.5 text-white shadow-sm">
                  <Award size={16} className="text-[#E9D49A] flex-shrink-0" />
                  <span className="text-[11px] font-semibold leading-tight">
                    2024 BBB Torch Award (A+ Rated)
                  </span>
                </div>
              </div>
            </div>
          </FadeInUp>

          {/* ── Right Column: Executive Story & 4 Credential Pills ── */}
          <FadeInUp delay={0.1} className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-[#9A7A2E] text-xs font-bold uppercase tracking-[0.25em] mb-2">
                Meet Your Executive Mentor
              </p>
              <h2
                className="text-3xl sm:text-4xl lg:text-[42px] text-[#12233D] leading-[1.12]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                From Zero to{" "}
                <span className="text-gold-metallic">Multi-Million Dollar Producer</span>{" "}
                — 30+ Years in Real Estate
              </h2>
            </div>

            <p className="text-[#12233D] text-base sm:text-lg font-medium leading-relaxed">
              Monique Carter built her brokerage and coaching legacy from the
              ground up—turning disciplined systems, ethical leadership, and{" "}
              <span className="text-gold-metallic font-bold">
                measurable client trust
              </span>{" "}
              into over{" "}
              <span className="text-gold-metallic font-bold">
                $643M+ in closed volume
              </span>
              .
            </p>

            <p className="text-[#4A5A70] text-base sm:text-lg leading-relaxed">
              Today, she teaches agents and brokers the exact financial models,
              brand authority frameworks, and conversion engines required to
              command luxury fees and scale without burnout.
            </p>

            {/* 4 Scannable Credential Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {CREDENTIAL_PILLS.map((pill) => {
                const Icon = pill.icon;
                return (
                  <div
                    key={pill.highlight}
                    className={`rounded-xl border border-[#DCE3EC] hover:border-[#C9A24B]/70 ${cardBgCls} p-4 flex items-center gap-3.5 shadow-sm transition-colors`}
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#0B1F3A] flex items-center justify-center flex-shrink-0">
                      <Icon size={18} className="text-[#E9D49A]" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#12233D]">
                        <span className="text-gold-metallic">{pill.highlight}</span>
                      </div>
                      <div className="text-xs font-medium text-[#4A5A70]">
                        {pill.text}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </FadeInUp>
        </div>
      </div>
    </section>
  );
}

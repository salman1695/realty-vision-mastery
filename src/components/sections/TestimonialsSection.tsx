"use client";

import { Star, Quote } from "lucide-react";
import { FadeInUp } from "@/components/ui/MotionWrapper";
import LuxuryBackdrop from "@/components/ui/LuxuryBackdrop";

const VERIFIED_TESTIMONIALS = [
  {
    author: "Funni Jones & Associates",
    role: "Verified Client Partner",
    quote:
      "I am thrilled to share my exceptional experience working with Carter and Associates, specifically with Monique Carter. From the very first interaction, her leadership and professionalism stood out.",
  },
  {
    author: "Robin Knazze",
    role: "Verified Client Review",
    quote:
      "Monique has a special gift and accepts an assignment for her clients that extends far beyond the transaction. Her professionalism and dedication are unmatched.",
  },
  {
    author: "Nita G",
    role: "Verified Client Review",
    quote:
      "I highly recommend working with Monique Carter & Associates. The team is proficient, professional, and delivers extraordinary communication.",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="relative py-20 overflow-hidden border-t border-[#C9A24B]/20">
      <LuxuryBackdrop />

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">
        <FadeInUp className="text-center mb-12">
          <p className="text-[#E9D49A] text-xs tracking-[0.25em] uppercase font-bold mb-3">
            Verified Client &amp; Industry Proof
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl text-white mb-3"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Trusted Leadership.{" "}
            <span className="text-gold-metallic">Proven Results.</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto">
            Hear directly from clients and partners who have experienced{" "}
            <span className="text-gold-metallic font-semibold">
              Monique Carter &amp; Associates
            </span>{" "}
            firsthand.
          </p>
        </FadeInUp>

        <div className="grid gap-6 md:grid-cols-3">
          {VERIFIED_TESTIMONIALS.map((item, idx) => (
            <FadeInUp key={item.author} delay={idx * 0.08}>
              <div className="relative rounded-2xl bg-white/5 backdrop-blur-md border border-[#C9A24B]/35 hover:border-[#E9D49A]/70 hover:shadow-[0_12px_40px_-12px_rgba(201,162,75,0.25)] transition-all duration-300 p-7 h-full flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        size={15}
                        className="text-[#E9D49A]"
                        fill="#E9D49A"
                      />
                    ))}
                  </div>
                  <Quote size={18} className="text-[#C9A24B]/50" />
                </div>

                <p className="text-slate-100 text-base leading-relaxed italic mb-6 flex-1">
                  &ldquo;{item.quote}&rdquo;
                </p>

                <div className="pt-4 border-t border-[#C9A24B]/20">
                  <div className="text-gold-metallic font-bold text-sm">
                    {item.author}
                  </div>
                  <div className="text-slate-300 text-xs mt-0.5">{item.role}</div>
                </div>
              </div>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Mail,
  Lock,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  GraduationCap,
  Award,
  Settings,
} from "lucide-react";
import LuxuryBackdrop from "@/components/ui/LuxuryBackdrop";
import { useAuth, type UserRole } from "@/context/AuthContext";

const ROLE_CARDS: {
  role: UserRole;
  title: string;
  person: string;
  route: string;
  description: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}[] = [
  {
    role: "student",
    title: "Login as Student",
    person: "Alex Rivera",
    route: "/portal",
    description: "7-Module LMS, Audio Player, Flipcards, Quiz & AI Coach",
    icon: GraduationCap,
  },
  {
    role: "coach",
    title: "Login as Coach",
    person: "Monique Carter",
    route: "/coach",
    description: "Student Roster, Pending Assignment Grading & Rubrics",
    icon: Award,
  },
  {
    role: "admin",
    title: "Login as Admin",
    person: "Platform Director",
    route: "/admin",
    description: "Waitlist Leads, Brokerage Seats & Launch Mode Toggles",
    icon: Settings,
  },
];

export default function LoginPage() {
  const router = useRouter();
  const { loginAs, loginWithEmail } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [forgotNotice, setForgotNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const role = loginWithEmail(email);
    if (role === "coach") router.push("/coach");
    else if (role === "admin") router.push("/admin");
    else router.push("/portal");
  };

  const handleRoleLogin = (role: UserRole, route: string) => {
    loginAs(role);
    router.push(route);
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-[#061226]">
      {/* ════════════════════════════════════════════════════════════
          LEFT PANEL — EXECUTIVE BRANDING (#061226)
      ════════════════════════════════════════════════════════════ */}
      <section className="relative lg:col-span-6 overflow-hidden p-8 sm:p-12 lg:p-16 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#C9A24B]/25">
        <LuxuryBackdrop enableSpotlight />

        <div className="relative z-10">
          <Link href="/" className="inline-flex items-center gap-3 group">
            <div className="flex items-center justify-center w-11 h-11 rounded border border-[#C9A24B]/60 bg-[#0B1F3A] group-hover:border-[#E9D49A] transition-colors">
              <span
                className="text-gold-metallic font-bold text-sm tracking-wider"
                style={{ fontFamily: "var(--font-display)" }}
              >
                RVM
              </span>
            </div>
            <div>
              <div
                className="text-gold-metallic text-lg tracking-wide"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Realty Vision Mastery
              </div>
              <div className="text-[#E9D49A]/65 text-[10px] tracking-[0.22em] uppercase">
                Academy™ · Member Portal
              </div>
            </div>
          </Link>
        </div>

        <div className="relative z-10 my-12 lg:my-0 max-w-lg">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#C9A24B]/40 bg-white/5 backdrop-blur-md mb-5">
            <Sparkles size={12} className="text-[#E9D49A]" />
            <span className="text-[#E9D49A] text-[10px] font-bold uppercase tracking-[0.22em]">
              White-Label Executive LMS
            </span>
          </div>

          <h1
            className="text-3xl sm:text-4xl lg:text-5xl text-white leading-tight mb-5"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Your Executive Real Estate{" "}
            <span className="gold-shimmer-text">Operating System</span>
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-8">
            Sign in with your Academy credentials or select one of the three
            demo roles on the right to preview the Student, Coach, or Admin
            experience.
          </p>

          <ul className="space-y-3">
            {[
              "7-Module Curriculum with Audio & Action Assignments",
              "24/7 AI Realty Coach & Facilitator Rubric Grading",
              "Executive Admin Controls for Launch Mode & Team Seats",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-sm text-slate-200">
                <CheckCircle2 size={16} className="text-[#E9D49A] flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative z-10 flex items-center justify-between text-xs text-slate-400 pt-6 border-t border-[#C9A24B]/20">
          <span>© 2026 Realty Vision Mastery Academy™</span>
          <span className="inline-flex items-center gap-1.5 text-[#E9D49A]">
            <ShieldCheck size={14} />
            2024 BBB Torch Award Winner
          </span>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          RIGHT PANEL — LOGIN FORM + 3 ONE-CLICK DEMO ROLE CARDS
      ════════════════════════════════════════════════════════════ */}
      <section className="lg:col-span-6 bg-[#F3F6FA] flex items-center justify-center p-6 sm:p-10 lg:p-12">
        <div className="w-full max-w-lg rounded-3xl bg-white border border-[#DCE3EC] shadow-[0_24px_60px_rgba(11,31,58,0.08)] p-7 sm:p-9 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gold-metallic" />

          <div className="mb-5">
            <p className="text-[#9A7A2E] text-[11px] font-bold uppercase tracking-[0.22em] mb-1">
              Member Sign In
            </p>
            <h2
              className="text-2xl sm:text-3xl text-[#12233D]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Welcome Back
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label
                htmlFor="login-email"
                className="block text-[11px] font-bold uppercase tracking-wider text-[#12233D] mb-1"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9A7A2E]"
                />
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="agent@brokerage.com"
                  className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg bg-[#F3F6FA] border border-[#DCE3EC] focus:border-[#C9A24B] focus:bg-white focus:outline-none text-[#12233D] placeholder-slate-400 transition-colors"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label
                  htmlFor="login-password"
                  className="block text-[11px] font-bold uppercase tracking-wider text-[#12233D]"
                >
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setForgotNotice(true)}
                  className="text-xs font-semibold text-[#9A7A2E] hover:underline"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <Lock
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9A7A2E]"
                />
                <input
                  id="login-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg bg-[#F3F6FA] border border-[#DCE3EC] focus:border-[#C9A24B] focus:bg-white focus:outline-none text-[#12233D] placeholder-slate-400 transition-colors"
                />
              </div>
            </div>

            {forgotNotice && (
              <p className="text-xs text-[#0B1F3A] bg-[#F3F6FA] border border-[#C9A24B]/40 rounded-lg px-3 py-2">
                Phase 1 Demo: Select any of the 3 Role Cards below to enter
                without a password.
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-[#0B1F3A] hover:bg-[#12233D] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors"
            >
              Sign In
            </button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <div className="flex-1 h-px bg-[#DCE3EC]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9A7A2E]">
              One-Click Demo Role Access
            </span>
            <div className="flex-1 h-px bg-[#DCE3EC]" />
          </div>

          <div className="space-y-3">
            {ROLE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <button
                  key={card.role}
                  type="button"
                  onClick={() => handleRoleLogin(card.role, card.route)}
                  className="w-full text-left rounded-2xl border border-[#DCE3EC] hover:border-[#C9A24B] bg-[#F3F6FA] hover:bg-white hover:shadow-[0_10px_28px_-10px_rgba(201,162,75,0.3)] p-4 transition-all duration-200 flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-[#0B1F3A] flex items-center justify-center flex-shrink-0">
                      <Icon size={18} className="text-[#E9D49A]" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-[#12233D]">
                          {card.title}
                        </span>
                        <span className="text-[11px] font-semibold text-[#9A7A2E]">
                          ({card.person})
                        </span>
                      </div>
                      <p className="text-xs text-[#4A5A70] truncate">
                        {card.description}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    size={16}
                    className="text-[#9A7A2E] flex-shrink-0 group-hover:translate-x-1 transition-transform"
                  />
                </button>
              );
            })}
          </div>

          <div className="mt-5 text-center">
            <Link
              href="/"
              className="text-xs font-medium text-[#4A5A70] hover:text-[#12233D] transition-colors"
            >
              ← Back to Realty Vision Mastery Home
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  CheckCircle,
  Loader2,
  User,
  Mail,
  Phone,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import type { LeadFormData, LeadInterest } from "@/types";

interface WaitlistModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const INTEREST_OPTIONS: { value: LeadInterest; label: string }[] = [
  { value: "full-academy", label: "Full Academy Access" },
  { value: "single-course", label: "Individual Courses" },
  { value: "technology-stack", label: "Technology & AI Stack" },
  { value: "general-info", label: "General Information" },
];

const DEFAULT_FORM: LeadFormData = {
  fullName: "",
  email: "",
  phone: "",
  interest: "full-academy",
};

export default function WaitlistModal({ isOpen, onClose }: WaitlistModalProps) {
  const [form, setForm] = useState<LeadFormData>(DEFAULT_FORM);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    },
    []
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    const payload: LeadFormData = {
      ...form,
      source: "waitlist-modal",
      timestamp: new Date().toISOString(),
    };

    try {
      const GHL_WEBHOOK_URL = process.env.NEXT_PUBLIC_GHL_WEBHOOK_URL ?? "";

      if (GHL_WEBHOOK_URL) {
        const res = await fetch(GHL_WEBHOOK_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error("Submission failed");
      } else {
        await new Promise((r) => setTimeout(r, 900));
        console.info("[Waitlist] Dev submission payload:", payload);
      }

      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMsg("Something went wrong. Please try again or email us directly.");
    }
  };

  const handleReset = () => {
    setForm(DEFAULT_FORM);
    setStatus("idle");
    setErrorMsg("");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* ── Backdrop ── */}
          <motion.div
            key="backdrop"
            className="fixed inset-0 z-[95] bg-black/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            aria-hidden="true"
          />

          {/* ── Modal Panel ── */}
          <motion.div
            key="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="waitlist-title"
            className="fixed inset-0 z-[100] overflow-y-auto p-4 flex items-center justify-center pointer-events-none"
          >
            <motion.div
              className={[
                "relative w-full max-w-lg max-h-[90vh] overflow-y-auto pointer-events-auto",
                "bg-[#061226]/95 border border-[#C9A24B]/50 rounded-3xl backdrop-blur-xl",
                "shadow-[0_0_50px_rgba(201,162,75,0.18)]",
                "p-6 sm:p-7",
              ].join(" ")}
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Subtle gold top accent bar */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gold-metallic" />

              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-3.5 right-3.5 p-1.5 text-slate-400 hover:text-[#E9D49A] transition-colors rounded-sm z-10"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>

              {status === "success" ? (
                <div className="py-4 text-center space-y-3">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    className="flex justify-center"
                  >
                    <CheckCircle size={48} className="text-[#E9D49A]" strokeWidth={1.5} />
                  </motion.div>
                  <h2
                    className="gold-shimmer-text text-2xl"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    You&apos;re on the Priority List
                  </h2>
                  <p className="text-slate-200 text-sm leading-relaxed">
                    Thank you, <strong className="text-[#E9D49A]">{form.fullName}</strong>.
                    We&apos;ll reach out to{" "}
                    <strong className="text-[#E9D49A]">{form.email}</strong> with
                    exclusive early-access details.
                  </p>
                  <button
                    onClick={handleReset}
                    className="mt-2 px-6 py-2.5 bg-[#0B1F3A] border border-[#C9A24B]/40 hover:border-[#E9D49A] text-[#E9D49A] text-sm font-medium rounded-lg transition-colors"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <div>
                  <div className="mb-4 pr-7">
                    <div className="inline-flex items-center gap-1.5 text-[#E9D49A] text-[10px] tracking-[0.22em] uppercase font-bold mb-1">
                      <Sparkles size={11} />
                      Executive Pre-Launch Access
                    </div>
                    <h2
                      id="waitlist-title"
                      className="gold-shimmer-text text-2xl leading-tight"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      Secure Your Early Access
                    </h2>
                    <p className="text-slate-300 text-xs sm:text-sm mt-1 leading-relaxed">
                      Join the Realty Vision Mastery Academy™ priority list for
                      founding cohort invitations.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-3" noValidate>
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-[11px] font-semibold text-slate-300 mb-1 tracking-wider uppercase"
                      >
                        Full Name <span className="text-[#dc2626]">*</span>
                      </label>
                      <div className="relative">
                        <User
                          size={15}
                          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C9A24B]"
                        />
                        <input
                          id="fullName"
                          name="fullName"
                          type="text"
                          required
                          autoComplete="name"
                          value={form.fullName}
                          onChange={handleChange}
                          placeholder="Your full name"
                          className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#0B1F3A]/80 text-white border border-[#C9A24B]/30 hover:border-[#C9A24B]/60 focus:border-[#E9D49A] focus:outline-none placeholder-slate-400 rounded-xl transition-colors"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-[11px] font-semibold text-slate-300 mb-1 tracking-wider uppercase"
                      >
                        Email Address <span className="text-[#dc2626]">*</span>
                      </label>
                      <div className="relative">
                        <Mail
                          size={15}
                          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C9A24B]"
                        />
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="you@brokerage.com"
                          className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#0B1F3A]/80 text-white border border-[#C9A24B]/30 hover:border-[#C9A24B]/60 focus:border-[#E9D49A] focus:outline-none placeholder-slate-400 rounded-xl transition-colors"
                        />
                      </div>
                    </div>

                    {/* Phone */}
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-[11px] font-semibold text-slate-300 mb-1 tracking-wider uppercase"
                      >
                        Phone Number <span className="text-[#dc2626]">*</span>
                      </label>
                      <div className="relative">
                        <Phone
                          size={15}
                          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C9A24B]"
                        />
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          autoComplete="tel"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+1 (555) 000-0000"
                          className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#0B1F3A]/80 text-white border border-[#C9A24B]/30 hover:border-[#C9A24B]/60 focus:border-[#E9D49A] focus:outline-none placeholder-slate-400 rounded-xl transition-colors"
                        />
                      </div>
                    </div>

                    {/* Interest */}
                    <div>
                      <label
                        htmlFor="interest"
                        className="block text-[11px] font-semibold text-slate-300 mb-1 tracking-wider uppercase"
                      >
                        Primary Interest <span className="text-[#dc2626]">*</span>
                      </label>
                      <div className="relative">
                        <Sparkles
                          size={15}
                          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C9A24B] pointer-events-none"
                        />
                        <select
                          id="interest"
                          name="interest"
                          required
                          value={form.interest}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#0B1F3A]/80 text-white border border-[#C9A24B]/30 hover:border-[#C9A24B]/60 focus:border-[#E9D49A] focus:outline-none rounded-xl transition-colors cursor-pointer"
                        >
                          {INTEREST_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value} className="bg-[#061226]">
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {status === "error" && (
                      <p className="text-[#dc2626] text-xs">{errorMsg}</p>
                    )}

                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="w-full py-3.5 text-xs sm:text-sm font-bold tracking-wider uppercase btn-gold-shimmer rounded-xl shadow-[0_6px_28px_rgba(201,162,75,0.35)] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          Reserve My Spot
                          <ArrowRight size={15} />
                        </>
                      )}
                    </button>

                    <p className="text-slate-400 text-[11px] text-center leading-relaxed">
                      Confidential &amp; secure. Unsubscribe at any time.
                    </p>
                  </form>
                </div>
              )}
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

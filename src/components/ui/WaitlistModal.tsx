"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle, Loader2 } from "lucide-react";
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

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  // Lock scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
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
      /**
       * GHL Webhook-ready submission.
       * Replace GHL_WEBHOOK_URL with your actual GoHighLevel webhook endpoint.
       * The payload shape matches GHL's standard contact form format.
       */
      const GHL_WEBHOOK_URL = process.env.NEXT_PUBLIC_GHL_WEBHOOK_URL ?? "";

      if (GHL_WEBHOOK_URL) {
        const res = await fetch(GHL_WEBHOOK_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error("Submission failed");
      } else {
        // Dev mode: simulate network delay
        await new Promise((r) => setTimeout(r, 1200));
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
                "bg-[#061226] border border-[#C9A24B]/45 rounded-lg",
                "shadow-[0_24px_80px_rgba(0,0,0,0.9),0_0_60px_rgba(201,162,75,0.12)]",
                "p-5 sm:p-6",
              ].join(" ")}
              initial={{ opacity: 0, y: 32, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Gold top line */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gold-metallic" />

              {/* ── Close Button ── */}
              <button
                onClick={onClose}
                className="absolute top-3.5 right-3.5 p-1.5 text-slate-400 hover:text-[#d4af37] transition-colors rounded-sm z-10"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>

              {/* ── Success State ── */}
              {status === "success" ? (
                <div className="py-4 text-center space-y-3">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    className="flex justify-center"
                  >
                    <CheckCircle size={48} className="text-[#d4af37]" strokeWidth={1.5} />
                  </motion.div>
                  <h2
                    className="text-gold-metallic font-serif font-bold text-2xl"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    You&apos;re on the List!
                  </h2>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Thank you, <strong className="text-[#d4af37]">{form.fullName}</strong>!
                    We&apos;ll be in touch at{" "}
                    <strong className="text-[#d4af37]">{form.email}</strong> with
                    exclusive early-access details before our official launch.
                  </p>
                  <p className="text-slate-500 text-xs">
                    Watch for our email — check your spam folder just in case.
                  </p>
                  <button
                    onClick={handleReset}
                    className="mt-2 px-6 py-2.5 bg-[#1a202c] border border-[#d4af37]/30 hover:border-[#d4af37]/60 text-[#d4af37] text-sm font-medium rounded-sm transition-all duration-200"
                  >
                    Close
                  </button>
                </div>
              ) : (
                /* ── Form State ── */
                <div>
                  {/* Header */}
                  <div className="mb-4 pr-7">
                    <p className="text-[#d4af37]/75 text-[11px] tracking-[0.2em] uppercase font-semibold mb-1">
                      Pre-Launch Access
                    </p>
                    <h2
                      id="waitlist-title"
                      className="text-gold-metallic font-serif font-bold text-2xl leading-tight"
                      style={{ fontFamily: "var(--font-serif)" }}
                    >
                      Secure Your Early Access
                    </h2>
                    <p className="text-slate-400 text-xs sm:text-sm mt-1.5 leading-relaxed">
                      Join the waitlist for Realty Vision Mastery Academy and
                      be first to access exclusive launch terms.
                    </p>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleSubmit} className="space-y-3" noValidate>
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-medium text-slate-400 mb-1.5 tracking-wider uppercase"
                      >
                        Full Name <span className="text-[#b91c1c]">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        value={form.fullName}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className={[
                          "w-full px-4 py-3 text-sm bg-[#1a202c] text-white",
                          "border border-[#d4af37]/20 hover:border-[#d4af37]/40",
                          "focus:border-[#d4af37]/70 focus:outline-none",
                          "placeholder-slate-600 rounded-sm",
                          "transition-colors duration-200",
                        ].join(" ")}
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-medium text-slate-400 mb-1.5 tracking-wider uppercase"
                      >
                        Email Address <span className="text-[#b91c1c]">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className={[
                          "w-full px-4 py-3 text-sm bg-[#1a202c] text-white",
                          "border border-[#d4af37]/20 hover:border-[#d4af37]/40",
                          "focus:border-[#d4af37]/70 focus:outline-none",
                          "placeholder-slate-600 rounded-sm",
                          "transition-colors duration-200",
                        ].join(" ")}
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-medium text-slate-400 mb-1.5 tracking-wider uppercase"
                      >
                        Phone Number <span className="text-[#b91c1c]">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+1 (555) 000-0000"
                        className={[
                          "w-full px-4 py-3 text-sm bg-[#1a202c] text-white",
                          "border border-[#d4af37]/20 hover:border-[#d4af37]/40",
                          "focus:border-[#d4af37]/70 focus:outline-none",
                          "placeholder-slate-600 rounded-sm",
                          "transition-colors duration-200",
                        ].join(" ")}
                      />
                    </div>

                    {/* Interest */}
                    <div>
                      <label
                        htmlFor="interest"
                        className="block text-xs font-medium text-slate-400 mb-1.5 tracking-wider uppercase"
                      >
                        Primary Interest <span className="text-[#b91c1c]">*</span>
                      </label>
                      <select
                        id="interest"
                        name="interest"
                        required
                        value={form.interest}
                        onChange={handleChange}
                        className={[
                          "w-full px-4 py-3 text-sm bg-[#1a202c] text-white",
                          "border border-[#d4af37]/20 hover:border-[#d4af37]/40",
                          "focus:border-[#d4af37]/70 focus:outline-none",
                          "rounded-sm transition-colors duration-200",
                          "appearance-none cursor-pointer",
                        ].join(" ")}
                      >
                        {INTEREST_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Error Message */}
                    {status === "error" && (
                      <p className="text-[#dc2626] text-xs">{errorMsg}</p>
                    )}

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className={[
                        "w-full py-3.5 text-sm font-bold tracking-wider uppercase",
                        "bg-gold-metallic text-[#0d1117]",
                        "hover:opacity-90 active:opacity-80",
                        "transition-all duration-200 rounded-sm",
                        "shadow-[0_4px_20px_rgba(212,175,55,0.3)]",
                        "hover:shadow-[0_6px_28px_rgba(212,175,55,0.45)]",
                        "disabled:opacity-60 disabled:cursor-not-allowed",
                        "flex items-center justify-center gap-2",
                      ].join(" ")}
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        "Reserve My Spot"
                      )}
                    </button>

                    <p className="text-slate-600 text-[11px] text-center leading-relaxed">
                      No spam, ever. Your information is confidential and secure.
                      Unsubscribe at any time.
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

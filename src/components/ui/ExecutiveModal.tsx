"use client";

import { useState, useEffect } from "react";
import { X, CheckCircle2, ArrowRight } from "lucide-react";
import type { ModalContext } from "@/config/ghlConfig";

interface ExecutiveModalProps {
  modal: ModalContext | null;
  onClose: () => void;
}

export default function ExecutiveModal({ modal, onClose }: ExecutiveModalProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSubmitted(false);
    setError("");
  }, [modal]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (modal) {
      window.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [modal, onClose]);

  if (!modal) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !email.includes("@")) {
      setError("Please enter your full name and a valid email address.");
      return;
    }
    setError("");
    setSubmitted(true);
    if (modal.purpose === "resources") {
      const link = document.createElement("a");
      link.href = "/assets/The-Vision-Gap-Executive-Guide.pdf";
      link.download = "The-Vision-Gap-Executive-Guide.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#061324]/80 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="exec-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-[22px] bg-[#081a30] border border-[#d9b675]/50 p-6 sm:p-8 text-[#f8f3e8] shadow-[0_24px_70px_rgba(0,0,0,0.65)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 p-2 rounded-full text-[#d9b675] hover:bg-[#0e2440] transition-colors"
        >
          <X size={20} />
        </button>

        {submitted ? (
          <div className="py-6 text-center space-y-4">
            <CheckCircle2 size={52} className="text-[#f2d49a] mx-auto" />
            <h3
              id="exec-modal-title"
              className="text-2xl sm:text-3xl text-[#f2d49a]"
            >
              Request Received
            </h3>
            <p className="text-base text-[#f8f3e8]/90 leading-relaxed max-w-md mx-auto">
              Thank you, <strong>{fullName}</strong>. Our executive team will
              reach out to <strong>{email}</strong> shortly with next steps.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-2 px-8 py-3 rounded-[16px] bg-champagne text-[#061324] font-semibold text-base hover:opacity-95 transition-opacity"
            >
              Return to Page
            </button>
          </div>
        ) : (
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d9b675] mb-2">
              Realty Vision Mastery Academy™
            </p>
            <h3 id="exec-modal-title" className="text-2xl sm:text-3xl text-white mb-2">
              {modal.title}
            </h3>
            <p className="text-sm sm:text-base text-[#f8f3e8]/80 mb-6 leading-relaxed">
              {modal.subtitle}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label
                  htmlFor="exec-name"
                  className="block text-sm font-medium text-[#f2d49a] mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id="exec-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 rounded-[16px] bg-[#061324] border border-[#c6a46b]/40 focus:border-[#f2d49a] focus:outline-none text-base text-white placeholder-slate-400"
                />
              </div>

              <div>
                <label
                  htmlFor="exec-email"
                  className="block text-sm font-medium text-[#f2d49a] mb-1.5"
                >
                  Email Address *
                </label>
                <input
                  id="exec-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@brokerage.com"
                  className="w-full px-4 py-3 rounded-[16px] bg-[#061324] border border-[#c6a46b]/40 focus:border-[#f2d49a] focus:outline-none text-base text-white placeholder-slate-400"
                />
              </div>

              <div>
                <label
                  htmlFor="exec-phone"
                  className="block text-sm font-medium text-[#f2d49a] mb-1.5"
                >
                  Phone Number (Optional)
                </label>
                <input
                  id="exec-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(555) 000-0000"
                  className="w-full px-4 py-3 rounded-[16px] bg-[#061324] border border-[#c6a46b]/40 focus:border-[#f2d49a] focus:outline-none text-base text-white placeholder-slate-400"
                />
              </div>

              <div>
                <label
                  htmlFor="exec-notes"
                  className="block text-sm font-medium text-[#f2d49a] mb-1.5"
                >
                  Current Role or Brokerage (Optional)
                </label>
                <input
                  id="exec-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g., Producing Agent, Managing Broker"
                  className="w-full px-4 py-3 rounded-[16px] bg-[#061324] border border-[#c6a46b]/40 focus:border-[#f2d49a] focus:outline-none text-base text-white placeholder-slate-400"
                />
              </div>

              {error && (
                <p className="text-sm text-red-300 bg-red-950/50 border border-red-400/30 rounded-[12px] px-4 py-2.5">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-[18px] bg-champagne text-[#061324] font-semibold text-base flex items-center justify-center gap-2 hover:opacity-95 transition-opacity shadow-lg"
              >
                {modal.ctaLabel}
                <ArrowRight size={18} />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

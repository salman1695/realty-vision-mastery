"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Play } from "lucide-react";

interface IntroVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  /**
   * Pass a YouTube/Vimeo embed URL or leave undefined to show
   * a stylised "coming soon" placeholder.
   * Example: "https://www.youtube.com/embed/VIDEO_ID?autoplay=1"
   */
  videoUrl?: string;
}

export default function IntroVideoModal({
  isOpen,
  onClose,
  videoUrl,
}: IntroVideoModalProps) {
  /* Escape key */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  /* Scroll lock */
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="video-backdrop"
            className="fixed inset-0 z-[80] bg-black/90 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            key="video-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Founder introduction video"
            className="fixed inset-0 z-[90] flex items-center justify-center p-4 pointer-events-none"
          >
            <motion.div
              className="relative w-full max-w-4xl pointer-events-auto"
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Gold top accent */}
              <div className="absolute -top-px left-0 right-0 h-px bg-gold-metallic z-10" />

              {/* Close */}
              <button
                onClick={onClose}
                className="absolute -top-11 right-0 flex items-center gap-1.5 text-slate-400 hover:text-white text-sm transition-colors z-10"
                aria-label="Close video"
              >
                <X size={16} />
                Close
              </button>

              {/* Header strip */}
              <div className="bg-[#0d1117] border border-[#c99a3e]/30 border-b-0 rounded-t-sm px-6 py-4 flex items-center justify-between">
                <div>
                  <p className="text-[#d4af37]/60 text-[10px] tracking-[0.22em] uppercase font-semibold">
                    Founder&apos;s Introduction
                  </p>
                  <p
                    className="text-white font-semibold text-base mt-0.5"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    A Message from Monique Carter
                  </p>
                </div>
                <div className="w-8 h-8 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 flex items-center justify-center">
                  <Play size={14} className="text-[#d4af37] ml-0.5" />
                </div>
              </div>

              {/* Video Area — 16:9 */}
              <div className="relative w-full aspect-video bg-[#080b10] border border-[#c99a3e]/30 border-t-0 rounded-b-sm overflow-hidden">
                {videoUrl ? (
                  <iframe
                    src={videoUrl}
                    title="Monique Carter — Founder Introduction"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                  />
                ) : (
                  /* Coming-soon placeholder */
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-6">
                    {/* Animated gold ring */}
                    <div className="relative">
                      <motion.div
                        className="w-24 h-24 rounded-full border-2 border-[#d4af37]/30"
                        animate={{ scale: [1, 1.12, 1], opacity: [0.4, 0.15, 0.4] }}
                        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                      />
                      <button
                        onClick={onClose}
                        className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-gold-metallic flex items-center justify-center shadow-[0_0_40px_rgba(212,175,55,0.4)] hover:opacity-90 transition-opacity"
                        aria-label="Close — video coming soon"
                      >
                        <Play size={24} className="text-[#080b10] ml-1" fill="#080b10" />
                      </button>
                    </div>

                    <div className="text-center space-y-1.5">
                      <p
                        className="text-gold-metallic font-semibold text-lg"
                        style={{ fontFamily: "var(--font-serif)" }}
                      >
                        Introduction Video Coming Soon
                      </p>
                      <p className="text-slate-500 text-sm max-w-sm">
                        Monique Carter&apos;s founder message will be available here
                        at launch. Join the waitlist for early access.
                      </p>
                    </div>

                    {/* Subtle grid overlay */}
                    <div
                      className="absolute inset-0 opacity-[0.04] pointer-events-none"
                      style={{
                        backgroundImage:
                          "linear-gradient(#d4af37 1px, transparent 1px), linear-gradient(90deg, #d4af37 1px, transparent 1px)",
                        backgroundSize: "48px 48px",
                      }}
                    />
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

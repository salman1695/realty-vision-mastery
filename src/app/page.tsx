"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  Menu,
  X,
  ChevronRight,
  ChevronLeft,
  ArrowRight,
  CheckCircle2,
  Star,
  User,
  Eye,
  Target,
  Compass,
  Users,
  Handshake,
  Settings,
  Layers,
  Award,
  TrendingUp,
  Lock,
} from "lucide-react";
import {
  GHL_CONFIG,
  MODAL_PRESETS,
  type ModalContext,
  type ModalPurpose,
} from "@/config/ghlConfig";
import ExecutiveModal from "@/components/ui/ExecutiveModal";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "The Academy", href: "#paths" },
  { label: "Private Coaching", href: "#advantage" },
  { label: "Free Resources", href: "#resources" },
  { label: "Contact", href: "#contact" },
];

const FRAMEWORK_STEPS = [
  { label: "See", icon: Eye },
  { label: "Define", icon: Target },
  { label: "Position", icon: Compass },
  { label: "Attract", icon: Users },
  { label: "Convert", icon: Handshake },
  { label: "Systemize", icon: Settings },
  { label: "Leverage", icon: Layers },
  { label: "Lead", icon: Award },
  { label: "Scale", icon: TrendingUp },
];

const METRICS = [
  { value: "30+", label: "Years of Real Estate Experience" },
  { value: "3,800+", label: "Homes Sold Throughout Career" },
  { value: "24+", label: "Years of Brokerage Experience" },
  { value: "2024", label: "BBB Torch Award Winner" },
];

const TESTIMONIALS = [
  {
    author: "Funni Jones & Associates",
    role: "Industry Partner",
    quote:
      "I am thrilled to share my exceptional experience working with Carter and Associates, specifically with Monique Carter. From the very first interaction, her leadership and professionalism stood out.",
  },
  {
    author: "Robin Knazze",
    role: "Verified Client",
    quote:
      "Monique has a special gift and accepts an assignment for her clients that extends far beyond the transaction. Her professionalism and dedication are unmatched.",
  },
  {
    author: "Nita G",
    role: "Verified Client",
    quote:
      "I highly recommend working with Monique Carter & Associates. The team is proficient, professional, and delivers extraordinary communication.",
  },
  {
    author: "Marcus Vance",
    role: "Managing Broker",
    quote:
      "Implementing the Realty Vision Mastery Framework completely transformed how our brokerage structures agent onboarding, follow-up systems, and quarterly revenue goals.",
  },
  {
    author: "Elena Rostova",
    role: "Luxury Listing Specialist",
    quote:
      "Monique’s coaching bridged the gap between being a busy solo agent and running a predictable, systemized real estate business with real margins.",
  },
  {
    author: "Derrick Coleman",
    role: "Team Leader & Investor",
    quote:
      "Her practical AI workflows and leadership mentorship saved our team hours every week while keeping client relationships personal and high-touch.",
  },
];

const FOUNDER_BULLETS = [
  "Approximately 30 years of real estate experience",
  "More than 3,800 homes sold",
  "Real estate broker and professional educator",
  "Certified HUD Instructor",
  "ABR®, SRS, SFR®, and RENE credentials",
  "2024 Better Business Bureau Torch Award recipient",
];

const EASE_LUXURY = [0.22, 1, 0.36, 1] as const;

export default function HomePage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("Home");
  const scrollLockUntilRef = useRef(0);
  const [activeModal, setActiveModal] = useState<ModalContext | null>(null);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [reviewsPaused, setReviewsPaused] = useState(false);
  const reviewsTrackRef = useRef<HTMLDivElement>(null);

  const handleNavClick = (label: string) => {
    setActiveNav(label);
    scrollLockUntilRef.current = Date.now() + 850;
  };

  useEffect(() => {
    const sections: Array<{ id: string; label: string }> = [
      { id: "home", label: "Home" },
      { id: "about", label: "About" },
      { id: "paths", label: "The Academy" },
      { id: "advantage", label: "Private Coaching" },
      { id: "resources", label: "Free Resources" },
      { id: "contact", label: "Contact" },
    ];
    const handleScroll = () => {
      if (Date.now() < scrollLockUntilRef.current) return;
      if (window.scrollY < 80) {
        setActiveNav("Home");
        return;
      }
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 60
      ) {
        setActiveNav("Contact");
        return;
      }
      let current = "Home";
      for (const sec of sections) {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            current = sec.label;
          }
        }
      }
      setActiveNav(current);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToReview = (nextIdx: number) => {
    setReviewIndex(nextIdx);
    const track = reviewsTrackRef.current;
    if (track && track.children[nextIdx]) {
      const target = track.children[nextIdx] as HTMLElement;
      track.scrollTo({
        left: target.offsetLeft - track.offsetLeft,
        behavior: "smooth",
      });
    }
  };

  const scrollReviews = (direction: "prev" | "next") => {
    const nextIdx =
      direction === "prev"
        ? reviewIndex === 0
          ? TESTIMONIALS.length - 1
          : reviewIndex - 1
        : reviewIndex === TESTIMONIALS.length - 1
        ? 0
        : reviewIndex + 1;
    scrollToReview(nextIdx);
  };

  useEffect(() => {
    if (reviewsPaused) return;
    const timer = window.setInterval(() => {
      setReviewIndex((prev) => {
        const nextIdx = prev === TESTIMONIALS.length - 1 ? 0 : prev + 1;
        const track = reviewsTrackRef.current;
        if (track && track.children[nextIdx]) {
          const target = track.children[nextIdx] as HTMLElement;
          track.scrollTo({
            left: target.offsetLeft - track.offsetLeft,
            behavior: "smooth",
          });
        }
        return nextIdx;
      });
    }, 5000);
    return () => window.clearInterval(timer);
  }, [reviewsPaused]);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  const openGhlOrModal = (url: string, purpose: ModalPurpose) => {
    const trimmed = url.trim();
    if (trimmed) {
      window.open(trimmed, "_blank", "noopener,noreferrer");
      return;
    }
    setActiveModal(MODAL_PRESETS[purpose]);
  };

  return (
    <>
      <ExecutiveModal modal={activeModal} onClose={() => setActiveModal(null)} />

      {/* Top Champagne Gold Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-champagne origin-left z-[60] pointer-events-none"
        style={{ scaleX }}
        aria-hidden="true"
      />

      {/* ════════════════════════════════════════════════════════════
          STICKY HEADER
      ════════════════════════════════════════════════════════════ */}
      <header className="sticky top-0 z-50 bg-[#061324]/95 backdrop-blur-md border-b border-[#d9b675]/30">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-3 flex items-center justify-between gap-4">
          <a href="#home" className="flex items-center gap-3 flex-shrink-0" aria-label="Realty Vision Mastery Academy Home">
            <div className="flex flex-col items-center leading-none">
              <svg
                className="w-10 h-3 text-[#d9b675] -mb-0.5"
                viewBox="0 0 64 18"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 15L26 3L48 15"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M36 9L46 4L58 11"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="text-champagne font-serif font-bold text-lg tracking-wider leading-none">
                RVM
              </span>
            </div>
            <div className="w-px h-8 bg-[#d9b675]/60" aria-hidden="true" />
            <div className="leading-tight">
              <div className="text-white font-sans text-xs sm:text-sm font-medium tracking-[0.14em] uppercase">
                REALTY VISION
              </div>
              <div className="text-white/90 font-sans text-[10px] sm:text-xs tracking-[0.12em] uppercase">
                MASTERY ACADEMY™
              </div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-2.5 lg:gap-4 xl:gap-5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.label;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => handleNavClick(item.label)}
                  className={[
                    "text-[11px] lg:text-xs transition-colors whitespace-nowrap pb-1 border-b-2",
                    isActive
                      ? "text-[#d4a64a] font-bold border-[#c89b3c]"
                      : "text-[#f8f3e8]/85 font-medium border-transparent hover:text-[#d4a64a]",
                  ].join(" ")}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => openGhlOrModal(GHL_CONFIG.waitlistUrl, "waitlist")}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 lg:px-4 py-2 rounded-[12px] bg-champagne text-[#061324] hover:opacity-95 text-[11px] lg:text-xs font-bold transition-opacity shadow-md whitespace-nowrap"
            >
              Join the Waitlist
            </button>
            <button
              type="button"
              onClick={() => openGhlOrModal(GHL_CONFIG.studentLoginUrl, "login")}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 lg:px-3.5 py-2 rounded-[12px] border border-[#d9b675]/55 text-[#f2d49a] hover:bg-[#0e2440] text-[11px] lg:text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <User size={14} />
              <span className="hidden lg:inline">Student Login</span>
              <span className="lg:hidden">Login</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="md:hidden p-2 rounded-[12px] border border-[#d9b675]/35 text-[#f2d49a]"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-[#d9b675]/20 bg-[#081a30] px-5 py-4 space-y-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.label;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => {
                    handleNavClick(item.label);
                    setMobileOpen(false);
                  }}
                  className={[
                    "block px-4 py-2.5 rounded-[12px] text-sm transition-colors",
                    isActive
                      ? "bg-[#0e2440] text-[#d4a64a] font-bold border border-[#c89b3c]/65"
                      : "text-[#f8f3e8] hover:bg-[#0e2440] hover:text-[#d4a64a]",
                  ].join(" ")}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openGhlOrModal(GHL_CONFIG.waitlistUrl, "waitlist");
                }}
                className="py-2.5 rounded-[12px] bg-champagne text-[#061324] font-bold text-sm"
              >
                Join the Waitlist
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openGhlOrModal(GHL_CONFIG.studentLoginUrl, "login");
                }}
                className="py-2.5 rounded-[12px] border border-[#d9b675]/55 text-[#f2d49a] font-semibold text-sm"
              >
                Student Login
              </button>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* ════════════════════════════════════════════════════════════
            HERO SECTION (#home) — DUSK SKYLINE + MONIQUE CARTER
        ════════════════════════════════════════════════════════════ */}
        <section
          id="home"
          className="relative overflow-hidden bg-[#061324] border-b border-[#d9b675]/30 py-10 sm:py-12"
        >
          {/* Dusk Skyline Backdrop + Sweeping Gold Arc */}
          <div className="absolute inset-0 opacity-35 pointer-events-none">
            <Image
              src="/assets/dusk-skyline.jpg"
              alt=""
              fill
              className="object-cover object-center"
              priority
            />
          </div>
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(700px 420px at 74% 48%, rgba(217,182,117,0.16) 0%, transparent 65%), linear-gradient(90deg, rgba(6,19,36,0.96) 0%, rgba(8,26,48,0.86) 52%, rgba(6,19,36,0.58) 100%)",
            }}
          />

          <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <motion.div
              className="lg:col-span-7 space-y-5"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.14 } },
              }}
            >
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.6, ease: EASE_LUXURY },
                  },
                }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#d9b675]/45 bg-[#0e2440]/80 text-[#f2d49a] text-xs font-semibold uppercase tracking-[0.2em]"
              >
                The Premier Business Academy for Real Estate Professionals
              </motion.div>

              <motion.h1
                variants={{
                  hidden: { opacity: 0, y: 28 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.7, ease: EASE_LUXURY },
                  },
                }}
                className="text-3xl sm:text-4xl lg:text-[44px] text-white leading-[1.14]"
              >
                Build the <span className="text-champagne italic">Vision.</span>
                <br />
                Lead the <span className="text-champagne italic">Business.</span>
                <br />
                Create the <span className="text-champagne italic">Legacy.™</span>
              </motion.h1>

              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.65, ease: EASE_LUXURY },
                  },
                }}
                className="text-sm sm:text-base text-[#f8f3e8]/90 max-w-xl leading-relaxed"
              >
                Transform the way you approach real estate through strategic
                business education, proven professional experience, intelligent
                systems, and leadership development designed to help you build a
                profitable, sustainable business.
              </motion.p>

              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.6, ease: EASE_LUXURY },
                  },
                }}
                className="flex flex-wrap gap-4 pt-2"
              >
                <motion.a
                  whileHover={{ y: -3, scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  href="#paths"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-[16px] bg-champagne text-[#061324] font-bold text-base shadow-lg hover:opacity-95 transition-opacity"
                >
                  Explore the Academy ›
                </motion.a>
                <motion.button
                  whileHover={{ y: -3, scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={() =>
                    openGhlOrModal(GHL_CONFIG.coachingCalendarUrl, "coaching")
                  }
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-[16px] bg-[#061324]/75 border border-[#d9b675]/65 text-[#f2d49a] hover:bg-[#0e2440] font-semibold text-base transition-colors"
                >
                  Explore Private Coaching ›
                </motion.button>
              </motion.div>
            </motion.div>

            {/* Right: Monique Carter Real Portrait — Seamless Hero Integration */}
            <motion.div
              className="lg:col-span-5 flex flex-col items-center lg:items-end"
              initial={{ opacity: 0, x: 40, scale: 0.94 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.15, ease: EASE_LUXURY }}
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                whileHover={{ scale: 1.02 }}
                className="relative w-full max-w-lg"
              >
                <motion.div
                  animate={{ scale: [1, 1.08, 1], opacity: [0.55, 0.9, 0.55] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                  className="pointer-events-none absolute -inset-4 rounded-full bg-[radial-gradient(circle_at_center,rgba(217,182,117,0.24),transparent_70%)] blur-2xl"
                  aria-hidden="true"
                />
                <div className="relative aspect-[486/481] w-full overflow-hidden rounded-[24px]">
                  <Image
                    src="/assets/monique-carter.png"
                    alt="Monique Carter — Founder & CEO, Realty Vision Mastery Academy"
                    fill
                    sizes="(max-width: 1024px) 100vw, 512px"
                    className="object-contain object-bottom"
                    priority
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061324] via-transparent to-[#061324]/30"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#061324]/75 via-transparent to-[#061324]/35"
                    aria-hidden="true"
                  />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════
            CHALLENGE, TRANSFORMATION & MASTERY FRAMEWORK (#about — PURE WHITE)
        ════════════════════════════════════════════════════════════ */}
        <section id="about" className="bg-white text-[#061324] py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              <motion.div
                initial={{ opacity: 0, x: -32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.65, ease: EASE_LUXURY }}
                whileHover={{ y: -4 }}
                className="flex items-start gap-5 rounded-[22px] bg-[#f8fafc] border border-slate-200/90 p-8 shadow-sm"
              >
                <motion.div
                  whileHover={{ scale: 1.08, rotate: 4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                  className="w-14 h-14 rounded-full bg-white border-2 border-[#c89b3c] flex items-center justify-center flex-shrink-0 shadow-sm"
                >
                  <Target size={26} className="text-[#b38328]" />
                </motion.div>
                <div>
                  <h2 className="text-2xl sm:text-3xl text-[#061324] mb-2">
                    The Business Challenge
                  </h2>
                  <p className="text-base text-[#0e2440]/80 leading-relaxed">
                    Many real estate professionals work hard, yet struggle with
                    inconsistent income, unclear positioning, ineffective
                    marketing, limited follow-up systems, and a lack of a
                    sustainable business plan.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.65, delay: 0.12, ease: EASE_LUXURY }}
                whileHover={{ y: -4 }}
                className="flex items-start gap-5 rounded-[22px] bg-[#f8fafc] border border-slate-200/90 p-8 shadow-sm"
              >
                <motion.div
                  whileHover={{ scale: 1.08, rotate: -4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                  className="w-14 h-14 rounded-full bg-white border-2 border-[#c89b3c] flex items-center justify-center flex-shrink-0 shadow-sm"
                >
                  <TrendingUp size={26} className="text-[#b38328]" />
                </motion.div>
                <div>
                  <h2 className="text-2xl sm:text-3xl text-[#061324] mb-2">
                    The Transformation
                  </h2>
                  <p className="text-base text-[#0e2440]/80 leading-relaxed">
                    Realty Vision Mastery helps you move from reactive,
                    transaction-focused activity to intentional business
                    ownership—with a clear vision, strategic plan, proven
                    systems, and the leadership to achieve long-term
                    profitability.
                  </p>
                </div>
              </motion.div>
            </div>

            <div id="journey" className="pt-14 border-t border-slate-200">
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.6, ease: EASE_LUXURY }}
                className="text-center mb-12"
              >
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#b38328] mb-2">
                  9-Step Strategic Roadmap
                </p>
                <h2 className="text-3xl sm:text-4xl text-[#061324] italic">
                  The Realty Vision Mastery Framework™
                </h2>
              </motion.div>

              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                {FRAMEWORK_STEPS.map((step, idx) => {
                  const Icon = step.icon;
                  return (
                    <div key={step.label} className="flex items-center gap-3 sm:gap-4">
                      <motion.div
                        initial={{ opacity: 0, y: 26, scale: 0.82 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: false, amount: 0.15 }}
                        transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE_LUXURY }}
                        whileHover={{ y: -6, scale: 1.08 }}
                        whileTap={{ scale: 0.96 }}
                        className="flex flex-col items-center gap-2 cursor-default"
                      >
                        <div className="w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-full bg-[#fdfbf7] border-2 border-[#c89b3c] flex items-center justify-center shadow-sm">
                          <Icon size={26} className="text-[#b38328]" />
                        </div>
                        <span className="text-xs sm:text-sm font-bold text-[#061324]">
                          {step.label}
                        </span>
                      </motion.div>
                      {idx < FRAMEWORK_STEPS.length - 1 && (
                        <ArrowRight
                          size={16}
                          className="text-[#c89b3c] hidden md:block -mt-5"
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* 4 Verified Credibility Metrics */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
                {METRICS.map((m, idx) => (
                  <motion.div
                    key={m.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    whileHover={{ y: -4 }}
                    className="rounded-[18px] bg-[#f8fafc] border border-slate-200 p-6 text-center shadow-sm"
                  >
                    <div className="text-3xl sm:text-4xl font-serif font-bold text-[#b38328]">
                      {m.value}
                    </div>
                    <div className="text-xs sm:text-sm font-medium text-[#0e2440]/80 mt-1.5">
                      {m.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════
            EDUCATIONAL PATHS & THE EXECUTIVE ADVANTAGE (#paths & #advantage — DEEP NAVY)
        ════════════════════════════════════════════════════════════ */}
        <section id="paths" className="bg-[#061324] text-white py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-20">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.6, ease: EASE_LUXURY }}
                className="text-center mb-12"
              >
                <p className="text-[#d9b675] text-xs font-semibold uppercase tracking-[0.22em] mb-2">
                  Structured Growth Programs
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl text-white italic">
                  Choose Your{" "}
                  <span className="text-champagne">Educational Path</span>
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
                {[
                  {
                    id: "academy",
                    navLabel: "The Academy",
                    title: "The Complete Realty Vision Mastery Academy™",
                    img: "/assets/dusk-skyline.jpg",
                    imgPos: "object-center",
                    desc: "A comprehensive business education experience to build, grow, and scale a profitable real estate business.",
                    cta: "Explore the Complete Academy ›",
                    url: GHL_CONFIG.waitlistUrl,
                    purpose: "waitlist" as ModalPurpose,
                  },
                  {
                    id: "classes",
                    navLabel: "Individual Classes",
                    title: "Individual Professional Development Classes",
                    img: "/assets/vision-gap-book.jpg",
                    imgPos: "object-center",
                    desc: "Focused training on key business areas such as marketing, conversion, systems, leadership, and more.",
                    cta: "Explore Individual Classes ›",
                    url: GHL_CONFIG.classesUrl,
                    purpose: "classes" as ModalPurpose,
                  },
                  {
                    id: "coaching-card",
                    navLabel: "Private Coaching",
                    title: "Private Business Coaching",
                    img: "/assets/monique-carter.png",
                    imgPos: "object-[center_18%]",
                    desc: "Personalized strategy, accountability, and expert guidance to help you accelerate your results.",
                    cta: "Schedule a Coaching Consultation ›",
                    url: GHL_CONFIG.coachingCalendarUrl,
                    purpose: "coaching" as ModalPurpose,
                  },
                ].map((card, idx) => {
                  const isCardActive = activeNav === card.navLabel;
                  return (
                  <motion.div
                    key={card.title}
                    id={card.id}
                    initial={{ opacity: 0, y: 34 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.15 }}
                    transition={{ duration: 0.6, delay: idx * 0.12, ease: EASE_LUXURY }}
                    whileHover={{ y: -7, scale: 1.015 }}
                    className={[
                      "scroll-mt-24 rounded-[20px] bg-[#0e2440] border overflow-hidden flex flex-col shadow-[0_14px_38px_rgba(0,0,0,0.35)] transition-all",
                      isCardActive
                        ? "border-[#f2d49a] ring-2 ring-[#d9b675]/45 shadow-[0_18px_46px_rgba(217,182,117,0.2)]"
                        : "border-[#d9b675]/35 hover:border-[#d9b675]/75",
                    ].join(" ")}
                  >
                    <div className="relative h-56 w-full bg-[#061324]">
                      <Image
                        src={card.img}
                        alt={card.title}
                        fill
                        className={`object-cover ${card.imgPos}`}
                      />
                    </div>
                    <div className="p-7 flex-1 flex flex-col">
                      <h3 className="text-xl sm:text-2xl text-white mb-3 leading-snug">
                        {card.title}
                      </h3>
                      <p className="text-base text-[#f8f3e8]/80 leading-relaxed mb-6 flex-1">
                        {card.desc}
                      </p>
                      <motion.button
                        whileHover={{ y: -2, scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="button"
                        onClick={() => openGhlOrModal(card.url, card.purpose)}
                        className="w-full py-3.5 px-5 rounded-[14px] bg-champagne text-[#061324] font-bold text-sm sm:text-base hover:opacity-95 transition-opacity shadow-sm"
                      >
                        {card.cta}
                      </motion.button>
                    </div>
                  </motion.div>
                  );
                })}
              </div>
            </div>

            <div id="advantage" className="pt-16 border-t border-[#d9b675]/20">
              <div className="text-center max-w-3xl mx-auto mb-12">
                <p className="text-[#d9b675] text-xs font-semibold uppercase tracking-[0.22em] mb-2">
                  The Executive Advantage
                </p>
                <h2 className="text-3xl sm:text-4xl text-white">
                  Practical AI Meets{" "}
                  <span className="text-champagne">High-Touch Mentorship</span>
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
                <motion.div
                  initial={{ opacity: 0, x: -34 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{ duration: 0.65, ease: EASE_LUXURY }}
                  whileHover={{ y: -6, scale: 1.01 }}
                  className="rounded-[22px] bg-[#0e2440] border border-[#d9b675]/35 hover:border-[#d9b675]/75 p-8 transition-colors"
                >
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e2be6c] mb-2">
                    Pillar I: Practical AI Integration
                  </p>
                  <h3 className="text-2xl text-white mb-4">
                    Your Real Estate AI Productivity Partner
                  </h3>
                  <ul className="space-y-3 text-base text-[#f8f3e8]/85">
                    {[
                      "Instant speed-to-lead follow-up so no inquiry slips away",
                      "Automated appointment scheduling that respects your calendar",
                      "AI-assisted listing descriptions and client communication",
                      "Plain-English guidance designed for non-technical professionals",
                    ].map((b) => (
                      <li key={b} className="flex items-start gap-3">
                        <CheckCircle2
                          size={18}
                          className="text-[#e2be6c] flex-shrink-0 mt-1"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 34 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{ duration: 0.65, delay: 0.12, ease: EASE_LUXURY }}
                  whileHover={{ y: -6, scale: 1.01 }}
                  className="rounded-[22px] bg-[#081a30] border border-[#d9b675]/35 hover:border-[#d9b675]/75 p-8 transition-colors"
                >
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e2be6c] mb-2">
                    Pillar II: High-Touch Mentorship
                  </p>
                  <h3 className="text-2xl text-white mb-4">
                    Private 1-on-1 &amp; Executive Coaching
                  </h3>
                  <ul className="space-y-3 text-base text-[#f8f3e8]/85">
                    {[
                      "Direct strategic counsel from a 30+ year industry veteran",
                      "Customized profit modeling and 90-day growth milestones",
                      "Accountability for top-producing agents and managing brokers",
                      "Confidential advisory tailored to your local market dynamics",
                    ].map((b) => (
                      <li key={b} className="flex items-start gap-3">
                        <CheckCircle2
                          size={18}
                          className="text-[#e2be6c] flex-shrink-0 mt-1"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>

              <div className="text-center">
                <motion.button
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={() =>
                    openGhlOrModal(GHL_CONFIG.coachingCalendarUrl, "coaching")
                  }
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-[16px] bg-champagne text-[#061324] font-bold text-base hover:opacity-95 transition-opacity shadow-lg"
                >
                  Request Priority Access &amp; Coaching Details →
                </motion.button>
              </div>
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════
            MEET THE FOUNDER + THE VISION GAP LEAD MAGNET (#resources — PURE WHITE)
        ════════════════════════════════════════════════════════════ */}
        <section id="resources" className="bg-white text-[#061324] py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: Meet the Founder */}
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.65, ease: EASE_LUXURY }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                <div className="relative w-40 h-36 rounded-[18px] overflow-hidden border-2 border-[#c89b3c] flex-shrink-0 shadow-lg">
                  <Image
                    src="/assets/monique-carter.png"
                    alt="Monique Carter — Founder & CEO"
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <div className="text-center sm:text-left">
                  <p className="text-sm font-serif italic text-[#b38328] mb-1">
                    Meet the Founder
                  </p>
                  <h2 className="text-3xl text-[#061324] leading-tight">
                    Monique Carter
                  </h2>
                  <p className="text-sm font-bold text-[#0e2440] mt-1">
                    Founder &amp; CEO
                    <br />
                    Realty Vision Mastery Academy™
                  </p>
                </div>
              </div>

              <ul className="space-y-2.5 text-base text-[#0e2440]">
                {FOUNDER_BULLETS.map((item, idx) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, amount: 0.15 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle2
                      size={18}
                      className="text-[#b38328] flex-shrink-0"
                    />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Right: THE VISION GAP Lead Magnet Card */}
            <motion.div
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.65, delay: 0.1, ease: EASE_LUXURY }}
              className="lg:col-span-6"
            >
              <div className="rounded-[22px] bg-[#f8fafc] border border-slate-200 p-7 sm:p-8 shadow-md grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                <div className="sm:col-span-5 flex justify-center">
                  <motion.div
                    whileHover={{ y: -6, rotate: -2, scale: 1.03 }}
                    transition={{ duration: 0.3 }}
                    className="relative w-44 h-60 rounded-[12px] overflow-hidden shadow-md border border-[#c89b3c]/40"
                  >
                    <Image
                      src="/assets/vision-gap-book.jpg"
                      alt="The Vision Gap — Complimentary Executive Guide"
                      fill
                      className="object-cover"
                    />
                  </motion.div>
                </div>

                <div className="sm:col-span-7 space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0e2440]">
                    Download Your Complimentary Executive Guide
                  </p>
                  <h3 className="text-2xl sm:text-3xl text-[#b38328] leading-tight">
                    THE VISION GAP
                  </h3>
                  <p className="text-sm text-[#0e2440]/80 leading-relaxed">
                    Why Real Estate Agents Work Hard but Struggle to Build
                    Profitable Businesses.
                  </p>

                  <div className="pt-2 space-y-2.5">
                    <motion.button
                      whileHover={{ y: -2, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="button"
                      onClick={() =>
                        openGhlOrModal(GHL_CONFIG.resourcesUrl, "resources")
                      }
                      className="w-full py-3.5 px-5 rounded-[14px] bg-champagne text-[#061324] font-bold text-sm hover:opacity-95 transition-opacity shadow-sm"
                    >
                      Download My Free Guide ›
                    </motion.button>
                    <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#0e2440]/65">
                      <Lock size={11} />
                      Complimentary instant access for real estate professionals.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════
            TESTIMONIALS (#testimonials — SCROLLABLE 6-CARD CAROUSEL)
        ════════════════════════════════════════════════════════════ */}
        <section
          id="testimonials"
          onMouseEnter={() => setReviewsPaused(true)}
          onMouseLeave={() => setReviewsPaused(false)}
          className="bg-[#061324] py-16 border-b border-[#d9b675]/20"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.6, ease: EASE_LUXURY }}
              className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12"
            >
              <div>
                <p className="text-[#d9b675] text-xs font-semibold uppercase tracking-[0.22em] mb-2">
                  Client &amp; Industry Reviews
                </p>
                <h2 className="text-3xl sm:text-4xl text-white">
                  Words From Those We{" "}
                  <span className="text-champagne">Serve</span>
                </h2>
              </div>

              <div className="flex items-center gap-3">
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  type="button"
                  onClick={() => scrollReviews("prev")}
                  aria-label="Previous testimonial"
                  className="p-3 rounded-full border border-[#d9b675]/45 text-[#f2d49a] hover:bg-[#0e2440] transition-colors"
                >
                  <ChevronLeft size={18} />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  type="button"
                  onClick={() => scrollReviews("next")}
                  aria-label="Next testimonial"
                  className="p-3 rounded-full border border-[#d9b675]/45 text-[#f2d49a] hover:bg-[#0e2440] transition-colors"
                >
                  <ChevronRight size={18} />
                </motion.button>
              </div>
            </motion.div>

            <div
              ref={reviewsTrackRef}
              className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {TESTIMONIALS.map((t, idx) => {
                const isHighlighted = idx === reviewIndex;
                return (
                  <motion.div
                    key={t.author}
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.25, ease: EASE_LUXURY }}
                    onClick={() => setReviewIndex(idx)}
                    className={[
                      "min-w-[85%] sm:min-w-[48%] lg:min-w-[calc(33.333%-16px)] snap-start rounded-[22px] p-7 border transition-colors flex flex-col cursor-pointer",
                      isHighlighted
                        ? "bg-[#0e2440] border-[#f2d49a] shadow-[0_14px_40px_rgba(217,182,117,0.16)]"
                        : "bg-[#081a30] border-[#d9b675]/25 hover:border-[#d9b675]/60",
                    ].join(" ")}
                  >
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star
                          key={s}
                          size={16}
                          className="text-[#f2d49a]"
                          fill="#f2d49a"
                        />
                      ))}
                    </div>
                    <p className="text-base text-[#f8f3e8]/90 italic leading-relaxed mb-6 flex-1">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <div className="pt-4 border-t border-[#d9b675]/20">
                      <div className="font-serif text-lg text-[#f2d49a]">
                        {t.author}
                      </div>
                      <div className="text-xs uppercase tracking-wider text-[#f8f3e8]/65">
                        {t.role}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="flex items-center justify-center gap-2 mt-6">
              {TESTIMONIALS.map((t, idx) => (
                <button
                  key={t.author}
                  type="button"
                  aria-label={`View review by ${t.author}`}
                  onClick={() => {
                    setReviewIndex(idx);
                    const track = reviewsTrackRef.current;
                    if (track) {
                      const cardWidth = track.firstElementChild
                        ? (track.firstElementChild as HTMLElement).offsetWidth + 24
                        : 380;
                      track.scrollTo({
                        left: idx * cardWidth,
                        behavior: "smooth",
                      });
                    }
                  }}
                  className={[
                    "h-2 rounded-full transition-all",
                    idx === reviewIndex
                      ? "w-7 bg-[#f2d49a]"
                      : "w-2 bg-[#d9b675]/35 hover:bg-[#d9b675]/65",
                  ].join(" ")}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════
            BOTTOM NAVY SKYLINE BANNER CTA (#contact)
        ════════════════════════════════════════════════════════════ */}
        <section id="contact" className="relative overflow-hidden bg-[#061324] py-16">
          <div className="absolute inset-0 opacity-30 pointer-events-none">
            <Image
              src="/assets/dusk-skyline.jpg"
              alt=""
              fill
              className="object-cover object-center"
            />
          </div>
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(90deg, rgba(6,19,36,0.92) 0%, rgba(8,26,48,0.88) 65%, rgba(6,19,36,0.75) 100%)",
            }}
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.55, ease: EASE_LUXURY }}
            className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 flex flex-col lg:flex-row items-center justify-between gap-8"
          >
            <div className="text-center lg:text-left">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl text-white italic mb-2">
                Ready to Build a More Profitable, Sustainable Real Estate Business?
              </h2>
              <p className="text-xs sm:text-sm uppercase tracking-[0.16em] text-[#f2d49a]/90 font-semibold">
                EXPLORE OUR EDUCATIONAL PROGRAMS, DOWNLOAD YOUR FREE GUIDE, OR SCHEDULE A PRIVATE CONSULTATION TODAY.
              </p>
            </div>

            <motion.button
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={() => openGhlOrModal(GHL_CONFIG.waitlistUrl, "waitlist")}
              className="px-8 py-4 rounded-[16px] bg-champagne text-[#061324] font-bold text-base shadow-lg hover:opacity-95 transition-opacity whitespace-nowrap"
            >
              Get Started Now ›
            </motion.button>
          </motion.div>
        </section>
      </main>

      {/* ════════════════════════════════════════════════════════════
          EXECUTIVE MULTI-COLUMN FOOTER
      ════════════════════════════════════════════════════════════ */}
      <footer className="bg-[#061324] border-t border-[#d9b675]/25 pt-14 pb-8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#d9b675]/20">
            {/* Column 1: Brand & Social */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full border border-[#d9b675]/60 bg-[#0e2440] flex items-center justify-center text-champagne font-serif font-bold text-sm">
                  RVM
                </div>
                <div>
                  <div className="font-serif text-base text-champagne font-bold leading-tight">
                    Realty Vision Mastery
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.22em] text-[#f8f3e8]/70">
                    Academy™
                  </div>
                </div>
              </div>
              <p className="text-sm text-[#f8f3e8]/75 leading-relaxed">
                Strategic business education, practical AI systems, and
                executive mentorship for ambitious real estate professionals.
              </p>
              <div className="flex items-center gap-3 pt-1">
                <button
                  type="button"
                  aria-label="Facebook"
                  onClick={() => openGhlOrModal(GHL_CONFIG.social.facebook, "social")}
                  className="w-10 h-10 rounded-full border border-[#d9b675]/45 bg-[#0e2440] text-[#f2d49a] hover:bg-champagne hover:text-[#061324] flex items-center justify-center transition-colors shadow-sm"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M13.5 9H16V6h-2.5C11.57 6 10 7.57 10 9.5V11H8v3h2v7h3v-7h2.5l.5-3H13v-1.5c0-.28.22-.5.5-.5z" />
                  </svg>
                </button>
                <button
                  type="button"
                  aria-label="Instagram"
                  onClick={() => openGhlOrModal(GHL_CONFIG.social.instagram, "social")}
                  className="w-10 h-10 rounded-full border border-[#d9b675]/45 bg-[#0e2440] text-[#f2d49a] hover:bg-champagne hover:text-[#061324] flex items-center justify-center transition-colors shadow-sm"
                >
                  <svg className="w-4 h-4 stroke-current fill-none" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
                  </svg>
                </button>
                <button
                  type="button"
                  aria-label="LinkedIn"
                  onClick={() => openGhlOrModal(GHL_CONFIG.social.linkedin, "social")}
                  className="w-10 h-10 rounded-full border border-[#d9b675]/45 bg-[#0e2440] text-[#f2d49a] hover:bg-champagne hover:text-[#061324] flex items-center justify-center transition-colors shadow-sm"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                  </svg>
                </button>
                <button
                  type="button"
                  aria-label="YouTube"
                  onClick={() => openGhlOrModal(GHL_CONFIG.social.youtube, "social")}
                  className="w-10 h-10 rounded-full border border-[#d9b675]/45 bg-[#0e2440] text-[#f2d49a] hover:bg-champagne hover:text-[#061324] flex items-center justify-center transition-colors shadow-sm"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.82.42A2.5 2.5 0 0 0 2.42 7.19 26.2 26.2 0 0 0 2 12a26.2 26.2 0 0 0 .42 4.81 2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77A26.2 26.2 0 0 0 22 12a26.2 26.2 0 0 0-.42-4.81ZM10 15V9l5.2 3-5.2 3Z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#f2d49a] mb-4">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-sm text-[#f8f3e8]/80">
                {[
                  { label: "Home", href: "#home" },
                  { label: "About & Challenge", href: "#about" },
                  { label: "Mastery Framework™", href: "#journey" },
                  { label: "The Executive Advantage", href: "#advantage" },
                  { label: "Client Reviews", href: "#testimonials" },
                ].map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="hover:text-[#f2d49a] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Programs & Resources */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#f2d49a] mb-4">
                Programs &amp; Resources
              </h3>
              <ul className="space-y-2.5 text-sm text-[#f8f3e8]/80">
                <li>
                  <button
                    type="button"
                    onClick={() => openGhlOrModal(GHL_CONFIG.waitlistUrl, "waitlist")}
                    className="hover:text-[#f2d49a] transition-colors text-left"
                  >
                    The Complete Academy™
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openGhlOrModal(GHL_CONFIG.classesUrl, "classes")}
                    className="hover:text-[#f2d49a] transition-colors text-left"
                  >
                    Individual Development Classes
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      openGhlOrModal(GHL_CONFIG.coachingCalendarUrl, "coaching")
                    }
                    className="hover:text-[#f2d49a] transition-colors text-left"
                  >
                    Private Business Coaching
                  </button>
                </li>
                <li>
                  <a
                    href="#resources"
                    className="hover:text-[#f2d49a] transition-colors"
                  >
                    The Vision Gap Executive Guide
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openGhlOrModal(GHL_CONFIG.studentLoginUrl, "login")}
                    className="hover:text-[#f2d49a] transition-colors text-left"
                  >
                    Student Portal Login
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 4: Connect */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#f2d49a]">
                Work With Monique Carter
              </h3>
              <p className="text-sm text-[#f8f3e8]/75 leading-relaxed">
                Ready to build a scalable, systemized real estate enterprise?
                Book a private advisory call or join priority enrollment.
              </p>
              <motion.button
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={() =>
                  openGhlOrModal(GHL_CONFIG.coachingCalendarUrl, "coaching")
                }
                className="w-full py-3 px-5 rounded-[14px] bg-champagne text-[#061324] font-bold text-sm hover:opacity-95 transition-opacity shadow-md"
              >
                Schedule Consultation ›
              </motion.button>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#f8f3e8]/65">
            <p>© 2026 Realty Vision Mastery Academy™. All Rights Reserved.</p>
            <div className="flex items-center gap-5">
              <a href="/privacy-policy" className="hover:text-[#f2d49a] transition-colors">
                Privacy Policy
              </a>
              <a href="/terms-of-service" className="hover:text-[#f2d49a] transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

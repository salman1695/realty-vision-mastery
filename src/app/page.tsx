"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, useScroll, useSpring } from "framer-motion";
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
  Quote,
  Sparkles,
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
  { target: 30, suffix: "+", useComma: false, label: "Years of Real Estate Experience" },
  { target: 3800, suffix: "+", useComma: true, label: "Homes Sold Throughout Career" },
  { target: 24, suffix: "+", useComma: false, label: "Years of Brokerage Experience" },
  { target: 2024, suffix: "", useComma: false, label: "BBB Torch Award Winner" },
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

function AnimatedCounter({
  target,
  suffix = "",
  useComma = false,
  durationMs = 1400,
}: {
  target: number;
  suffix?: string;
  useComma?: boolean;
  durationMs?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let rafId = 0;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [isInView, target, durationMs]);

  const formatted = useComma ? count.toLocaleString("en-US") : String(count);

  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
}

export default function HomePage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("Home");
  const scrollLockUntilRef = useRef(0);
  const [activeModal, setActiveModal] = useState<ModalContext | null>(null);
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

  const scrollReviews = (direction: "prev" | "next") => {
    const track = reviewsTrackRef.current;
    if (!track) return;
    const firstCard = track.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 24 : 380;
    const halfWidth = track.scrollWidth / 2;

    if (direction === "prev") {
      if (track.scrollLeft <= 10 && halfWidth > 0) {
        track.scrollLeft = halfWidth;
      }
      track.scrollBy({ left: -step, behavior: "smooth" });
    } else {
      if (halfWidth > 0 && track.scrollLeft >= halfWidth - 10) {
        track.scrollLeft = 0;
      }
      track.scrollBy({ left: step, behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (reviewsPaused) return;
    const track = reviewsTrackRef.current;
    if (!track) return;

    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 42;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const halfWidth = track.scrollWidth / 2;
      if (halfWidth > 0) {
        track.scrollLeft += speedPxPerSec * dt;
        if (track.scrollLeft >= halfWidth) {
          track.scrollLeft -= halfWidth;
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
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
          className="relative overflow-hidden bg-[#061324] border-b border-[#d9b675]/30 py-14 sm:py-16 lg:py-20"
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
                "radial-gradient(760px 460px at 74% 48%, rgba(217,182,117,0.18) 0%, transparent 65%), linear-gradient(90deg, rgba(6,19,36,0.97) 0%, rgba(8,26,48,0.88) 52%, rgba(6,19,36,0.6) 100%)",
            }}
          />

          <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              className="lg:col-span-7 space-y-6"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.12 } },
              }}
            >
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.55, ease: EASE_LUXURY },
                  },
                }}
                className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#d9b675]/45 bg-[#0e2440]/85 backdrop-blur-sm text-[#f2d49a] text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#f2d49a]" />
                The Premier Business Academy for Real Estate Professionals
              </motion.div>

              <motion.h1
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.65, ease: EASE_LUXURY },
                  },
                }}
                className="text-3xl sm:text-5xl lg:text-[48px] text-white leading-[1.12] tracking-tight"
              >
                Build the <span className="text-champagne italic">Vision.</span>
                <br />
                Lead the <span className="text-champagne italic">Business.</span>
                <br />
                Create the <span className="text-champagne italic">Legacy.™</span>
              </motion.h1>

              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.6, ease: EASE_LUXURY },
                  },
                }}
                className="text-sm sm:text-base text-[#f8f3e8]/85 max-w-xl leading-relaxed"
              >
                Transform the way you approach real estate through strategic
                business education, proven professional experience, intelligent
                systems, and leadership development designed to help you build a
                profitable, sustainable business.
              </motion.p>

              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.55, ease: EASE_LUXURY },
                  },
                }}
                className="flex flex-wrap gap-4 pt-1"
              >
                <motion.a
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2, ease: EASE_LUXURY }}
                  href="#paths"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-[16px] bg-champagne text-[#061324] font-bold text-base shadow-[0_10px_28px_rgba(217,182,117,0.28)] hover:opacity-95 transition-opacity"
                >
                  Explore the Academy ›
                </motion.a>
                <motion.button
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2, ease: EASE_LUXURY }}
                  type="button"
                  onClick={() =>
                    openGhlOrModal(GHL_CONFIG.coachingCalendarUrl, "coaching")
                  }
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-[16px] bg-[#061324]/80 backdrop-blur-sm border border-[#d9b675]/60 text-[#f2d49a] hover:bg-[#0e2440] font-semibold text-base transition-colors"
                >
                  Explore Private Coaching ›
                </motion.button>
              </motion.div>

              {/* Executive Trust Strip */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 14 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.55, ease: EASE_LUXURY },
                  },
                }}
                className="pt-4 border-t border-[#d9b675]/20 flex flex-wrap items-center gap-x-7 gap-y-3"
              >
                <div>
                  <div className="font-serif text-lg sm:text-xl font-bold text-[#f2d49a]">
                    30+ Years
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-[#f8f3e8]/65">
                    Industry Experience
                  </div>
                </div>
                <div className="h-8 w-px bg-[#d9b675]/25 hidden sm:block" />
                <div>
                  <div className="font-serif text-lg sm:text-xl font-bold text-[#f2d49a]">
                    3,800+
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-[#f8f3e8]/65">
                    Homes Sold
                  </div>
                </div>
                <div className="h-8 w-px bg-[#d9b675]/25 hidden sm:block" />
                <div>
                  <div className="font-serif text-lg sm:text-xl font-bold text-[#f2d49a]">
                    2024 BBB
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-[#f8f3e8]/65">
                    Torch Award Winner
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Right: Monique Carter Real Portrait — Seamless Hero Integration */}
            <motion.div
              className="lg:col-span-5 flex flex-col items-center lg:items-end"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.15, ease: EASE_LUXURY }}
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-full max-w-lg"
              >
                <motion.div
                  animate={{ scale: [1, 1.06, 1], opacity: [0.5, 0.85, 0.5] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="pointer-events-none absolute -inset-4 rounded-full bg-[radial-gradient(circle_at_center,rgba(217,182,117,0.24),transparent_70%)] blur-2xl"
                  aria-hidden="true"
                />
                <div className="relative aspect-[486/481] w-full overflow-hidden rounded-[26px] border border-[#d9b675]/25 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                  <Image
                    src="/assets/monique-carter.png"
                    alt="Monique Carter — Founder & CEO, Realty Vision Mastery Academy"
                    fill
                    sizes="(max-width: 1024px) 100vw, 512px"
                    className="object-contain object-bottom"
                    priority
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061324] via-transparent to-[#061324]/25"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#061324]/65 via-transparent to-[#061324]/30"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-4 left-4 right-4 sm:right-auto rounded-2xl bg-[#061324]/85 backdrop-blur-md border border-[#d9b675]/40 px-4 py-2.5 shadow-lg">
                    <div className="font-serif text-sm sm:text-base text-[#f2d49a] leading-tight">
                      Monique Carter
                    </div>
                    <div className="text-[11px] uppercase tracking-[0.14em] text-[#f8f3e8]/75">
                      Founder &amp; Managing Broker
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════
            CHALLENGE, TRANSFORMATION & MASTERY FRAMEWORK (#about — PURE WHITE)
        ════════════════════════════════════════════════════════════ */}
        <section id="about" className="bg-white text-[#061324] py-20 sm:py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-stretch">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.55, ease: EASE_LUXURY }}
                whileHover={{ y: -4, transition: { duration: 0.25, ease: EASE_LUXURY } }}
                className="flex items-start gap-5 rounded-[22px] bg-[#f8fafc] border border-slate-200/90 border-t-2 border-t-slate-300 p-7 sm:p-8 shadow-sm hover:shadow-md transition-[border-color,box-shadow] duration-300"
              >
                <div className="w-13 h-13 rounded-2xl bg-white border border-slate-300 flex items-center justify-center flex-shrink-0 shadow-sm">
                  <Target size={24} className="text-[#0e2440]" />
                </div>
                <div>
                  <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500 mb-1">
                    01 · The Reality
                  </span>
                  <h2 className="text-2xl sm:text-3xl text-[#061324] mb-2.5">
                    The Business Challenge
                  </h2>
                  <p className="text-sm sm:text-base text-[#0e2440]/80 leading-relaxed">
                    Many real estate professionals work hard, yet struggle with
                    inconsistent income, unclear positioning, ineffective
                    marketing, limited follow-up systems, and a lack of a
                    sustainable business plan.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.55, delay: 0.1, ease: EASE_LUXURY }}
                whileHover={{ y: -4, transition: { duration: 0.25, ease: EASE_LUXURY } }}
                className="flex items-start gap-5 rounded-[22px] bg-gradient-to-br from-[#fdfbf7] to-[#f8f3e8]/65 border border-[#d9b675]/45 border-t-2 border-t-[#c89b3c] p-7 sm:p-8 shadow-sm hover:shadow-[0_14px_34px_rgba(200,155,60,0.14)] transition-[border-color,box-shadow] duration-300"
              >
                <div className="w-13 h-13 rounded-2xl bg-white border border-[#c89b3c] flex items-center justify-center flex-shrink-0 shadow-sm">
                  <TrendingUp size={24} className="text-[#b38328]" />
                </div>
                <div>
                  <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-[#b38328] mb-1">
                    02 · The Solution
                  </span>
                  <h2 className="text-2xl sm:text-3xl text-[#061324] mb-2.5">
                    The Transformation
                  </h2>
                  <p className="text-sm sm:text-base text-[#0e2440]/85 leading-relaxed">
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
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.55, ease: EASE_LUXURY }}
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
                        initial={{ opacity: 0, y: 18, scale: 0.92 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, amount: 0.12 }}
                        transition={{ duration: 0.45, delay: idx * 0.05, ease: EASE_LUXURY }}
                        whileHover={{ y: -5, transition: { duration: 0.2, ease: EASE_LUXURY } }}
                        className="group flex flex-col items-center gap-2 cursor-default"
                      >
                        <div className="w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-full bg-gradient-to-b from-white to-[#fdfbf7] border-2 border-[#c89b3c]/75 group-hover:border-[#b38328] flex items-center justify-center shadow-sm group-hover:shadow-[0_10px_24px_rgba(200,155,60,0.2)] transition-[border-color,box-shadow] duration-300">
                          <Icon size={24} className="text-[#b38328]" />
                        </div>
                        <span className="text-xs sm:text-sm font-bold text-[#061324]">
                          {step.label}
                        </span>
                      </motion.div>
                      {idx < FRAMEWORK_STEPS.length - 1 && (
                        <ArrowRight
                          size={15}
                          className="text-[#c89b3c]/75 hidden md:block -mt-5"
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
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.45, delay: idx * 0.07, ease: EASE_LUXURY }}
                    whileHover={{ y: -4, transition: { duration: 0.2, ease: EASE_LUXURY } }}
                    className="rounded-[18px] bg-gradient-to-b from-white to-[#f8fafc] border border-slate-200 border-t-2 border-t-[#c89b3c]/75 p-6 text-center shadow-sm hover:shadow-md transition-[border-color,box-shadow] duration-300"
                  >
                    <div className="text-3xl sm:text-4xl font-serif font-bold text-[#b38328]">
                      <AnimatedCounter
                        target={m.target}
                        suffix={m.suffix}
                        useComma={m.useComma}
                      />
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
                viewport={{ once: true, amount: 0.12 }}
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
                ].map((card, idx) => (
                  <motion.div
                    key={card.title}
                    id={card.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.08 }}
                    transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE_LUXURY }}
                    whileHover={{ y: -6, transition: { duration: 0.25, ease: EASE_LUXURY } }}
                    className="group relative scroll-mt-24 rounded-[22px] bg-gradient-to-b from-[#0e2440] to-[#0a1c34] border border-[#d9b675]/30 hover:border-[#f2d49a]/75 overflow-hidden flex flex-col shadow-[0_14px_38px_rgba(0,0,0,0.35)] hover:shadow-[0_20px_48px_rgba(217,182,117,0.16)] transition-[border-color,box-shadow] duration-300"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 right-0 z-10 h-[1.5px] bg-gradient-to-r from-transparent via-[#f2d49a]/75 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />
                    <div className="relative h-56 w-full bg-[#061324] overflow-hidden">
                      <Image
                        src={card.img}
                        alt={card.title}
                        fill
                        className={`object-cover ${card.imgPos} group-hover:scale-105 transition-transform duration-500 ease-out`}
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0e2440] via-[#0e2440]/15 to-transparent"
                      />
                    </div>
                    <div className="p-6 sm:p-7 flex-1 flex flex-col">
                      <h3 className="text-xl sm:text-2xl text-white mb-3 leading-snug">
                        {card.title}
                      </h3>
                      <p className="text-sm sm:text-[15px] text-[#f8f3e8]/80 leading-relaxed mb-6 flex-1">
                        {card.desc}
                      </p>
                      <motion.button
                        whileHover={{ y: -2, scale: 1.015 }}
                        whileTap={{ scale: 0.98 }}
                        type="button"
                        onClick={() => openGhlOrModal(card.url, card.purpose)}
                        className="w-full py-3.5 px-5 rounded-[14px] bg-champagne text-[#061324] font-bold text-sm sm:text-base hover:opacity-95 transition-opacity shadow-sm"
                      >
                        {card.cta}
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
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

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-9">
                {[
                  {
                    pillar: "Pillar I · Practical AI Integration",
                    title: "Your Real Estate AI Productivity Partner",
                    icon: Sparkles,
                    initialX: -28,
                    delay: 0,
                    bullets: [
                      "Instant speed-to-lead follow-up so no inquiry slips away",
                      "Automated appointment scheduling that respects your calendar",
                      "AI-assisted listing descriptions and client communication",
                      "Plain-English guidance designed for non-technical professionals",
                    ],
                  },
                  {
                    pillar: "Pillar II · High-Touch Mentorship",
                    title: "Private 1-on-1 & Executive Coaching",
                    icon: Award,
                    initialX: 28,
                    delay: 0.1,
                    bullets: [
                      "Direct strategic counsel from a 30+ year industry veteran",
                      "Customized profit modeling and 90-day growth milestones",
                      "Accountability for top-producing agents and managing brokers",
                      "Confidential advisory tailored to your local market dynamics",
                    ],
                  },
                ].map((card) => {
                  const Icon = card.icon;
                  return (
                    <motion.div
                      key={card.pillar}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.08 }}
                      transition={{
                        duration: 0.5,
                        delay: card.delay,
                        ease: EASE_LUXURY,
                      }}
                      whileHover={{ y: -5, transition: { duration: 0.25, ease: EASE_LUXURY } }}
                      className="group relative overflow-hidden rounded-[20px] bg-gradient-to-b from-[#0e2440] to-[#0a1c34] border border-[#d9b675]/35 hover:border-[#f2d49a]/75 p-6 sm:p-7 shadow-[0_12px_32px_rgba(0,0,0,0.32)] hover:shadow-[0_16px_40px_rgba(217,182,117,0.14)] transition-[border-color,box-shadow] duration-300"
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#d9b675]/70 to-transparent opacity-60 group-hover:opacity-100 transition-opacity"
                      />

                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#e2be6c] mb-1.5">
                        <Icon size={14} className="shrink-0" />
                        <span>{card.pillar}</span>
                      </div>

                      <h3 className="text-xl sm:text-2xl text-white mb-4">
                        {card.title}
                      </h3>

                      <ul className="space-y-2.5 text-sm sm:text-[15px] text-[#f8f3e8]/85">
                        {card.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2.5">
                            <CheckCircle2
                              size={16}
                              className="text-[#e2be6c] shrink-0 mt-0.5"
                            />
                            <span className="leading-snug">{b}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  );
                })}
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
        <section id="resources" className="bg-white text-[#061324] py-20 sm:py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left: Meet the Founder */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.55, ease: EASE_LUXURY }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="flex flex-col sm:flex-row items-center sm:items-center gap-6">
                <div className="relative w-36 h-36 sm:w-40 sm:h-40 rounded-[22px] overflow-hidden border-2 border-[#c89b3c] ring-4 ring-[#f8f3e8] flex-shrink-0 shadow-lg">
                  <Image
                    src="/assets/monique-carter.png"
                    alt="Monique Carter — Founder & CEO"
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <div className="text-center sm:text-left">
                  <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-[#b38328] mb-1.5">
                    Meet the Founder
                  </span>
                  <h2 className="text-3xl sm:text-4xl text-[#061324] leading-tight">
                    Monique Carter
                  </h2>
                  <p className="text-sm font-semibold text-[#0e2440]/85 mt-1.5">
                    Founder &amp; CEO · Realty Vision Mastery Academy™
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {FOUNDER_BULLETS.map((item, idx) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.4, delay: idx * 0.04, ease: EASE_LUXURY }}
                    className="flex items-start gap-2.5 rounded-[14px] bg-[#fdfbf7] border border-[#d9b675]/30 px-3.5 py-3 shadow-[0_2px_10px_rgba(6,19,36,0.03)]"
                  >
                    <CheckCircle2
                      size={16}
                      className="text-[#b38328] flex-shrink-0 mt-0.5"
                    />
                    <span className="text-xs sm:text-[13px] font-medium text-[#0e2440] leading-snug">
                      {item}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right: THE VISION GAP Lead Magnet Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.55, delay: 0.1, ease: EASE_LUXURY }}
              className="lg:col-span-6"
            >
              <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#0e2440] to-[#061324] border border-[#d9b675]/45 p-7 sm:p-8 shadow-[0_22px_54px_rgba(6,19,36,0.2)] grid grid-cols-1 sm:grid-cols-12 gap-7 items-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(217,182,117,0.18),transparent_70%)]"
                />

                <div className="sm:col-span-5 flex justify-center relative">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-4 rounded-full bg-[#d9b675]/20 blur-xl"
                  />
                  <motion.div
                    whileHover={{ y: -5, rotate: -2, scale: 1.03 }}
                    transition={{ duration: 0.28, ease: EASE_LUXURY }}
                    className="relative w-44 h-60 rounded-[12px] overflow-hidden shadow-[0_16px_36px_rgba(0,0,0,0.45)] border border-[#d9b675]/50"
                  >
                    <Image
                      src="/assets/vision-gap-book.jpg"
                      alt="The Vision Gap — Complimentary Executive Guide"
                      fill
                      className="object-cover"
                    />
                  </motion.div>
                </div>

                <div className="sm:col-span-7 space-y-3.5 relative">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#061324]/75 border border-[#d9b675]/40 text-[10px] font-bold uppercase tracking-[0.18em] text-[#f2d49a]">
                    Complimentary Executive Guide
                  </span>
                  <h3 className="text-2xl sm:text-3xl text-champagne leading-tight">
                    THE VISION GAP
                  </h3>
                  <p className="text-sm text-[#f8f3e8]/85 leading-relaxed">
                    Why Real Estate Agents Work Hard but Struggle to Build
                    Profitable Businesses.
                  </p>

                  <div className="pt-2 space-y-2.5">
                    <motion.button
                      whileHover={{ y: -2, scale: 1.015 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ duration: 0.2, ease: EASE_LUXURY }}
                      type="button"
                      onClick={() =>
                        openGhlOrModal(GHL_CONFIG.resourcesUrl, "resources")
                      }
                      className="w-full py-3.5 px-5 rounded-[14px] bg-champagne text-[#061324] font-bold text-sm hover:opacity-95 transition-opacity shadow-lg"
                    >
                      Download My Free Guide ›
                    </motion.button>
                    <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#f8f3e8]/65">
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
            TESTIMONIALS (#testimonials — AUTO-SCROLLING MARQUEE CAROUSEL)
        ════════════════════════════════════════════════════════════ */}
        <section
          id="testimonials"
          className="bg-[#061324] py-20 border-b border-[#d9b675]/20 overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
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
                <span className="hidden md:inline-flex items-center gap-2 text-xs text-[#f8f3e8]/60 mr-2">
                  <span
                    className={`h-2 w-2 rounded-full transition-colors ${
                      reviewsPaused ? "bg-[#f2d49a]" : "bg-emerald-400 animate-pulse"
                    }`}
                  />
                  {reviewsPaused ? "Paused" : "Hover any review to pause"}
                </span>
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  type="button"
                  onClick={() => scrollReviews("prev")}
                  onMouseEnter={() => setReviewsPaused(true)}
                  onMouseLeave={() => setReviewsPaused(false)}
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
                  onMouseEnter={() => setReviewsPaused(true)}
                  onMouseLeave={() => setReviewsPaused(false)}
                  aria-label="Next testimonial"
                  className="p-3 rounded-full border border-[#d9b675]/45 text-[#f2d49a] hover:bg-[#0e2440] transition-colors"
                >
                  <ChevronRight size={18} />
                </motion.button>
              </div>
            </motion.div>

            <div className="relative">
              {/* Soft edge fades for clean marquee entry/exit */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-16 z-10 bg-gradient-to-r from-[#061324] to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-16 z-10 bg-gradient-to-l from-[#061324] to-transparent"
              />

              <div
                ref={reviewsTrackRef}
                className="flex gap-6 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {[...TESTIMONIALS, ...TESTIMONIALS].map((t, idx) => {
                  const initials = t.author
                    .split(/\s+/)
                    .filter((w) => /^[A-Za-z]/.test(w))
                    .slice(0, 2)
                    .map((w) => w[0].toUpperCase())
                    .join("");

                  return (
                    <motion.article
                      key={`${t.author}-${idx}`}
                      whileHover={{ y: -6 }}
                      transition={{ duration: 0.25, ease: EASE_LUXURY }}
                      onMouseEnter={() => setReviewsPaused(true)}
                      onMouseLeave={() => setReviewsPaused(false)}
                      onFocus={() => setReviewsPaused(true)}
                      onBlur={() => setReviewsPaused(false)}
                      tabIndex={0}
                      className="group relative min-w-[85%] sm:min-w-[48%] lg:min-w-[calc(33.333%-16px)] rounded-[22px] p-7 bg-gradient-to-b from-[#0e2440]/90 to-[#081a30]/95 border border-[#d9b675]/20 hover:border-[#f2d49a]/70 hover:shadow-[0_18px_42px_rgba(217,182,117,0.14)] transition-all duration-300 flex flex-col cursor-default outline-none focus-visible:border-[#f2d49a]"
                    >
                      {/* Top row: 5 stars + subtle quote icon */}
                      <div className="flex items-center justify-between mb-5">
                        <div className="flex items-center gap-1">
                          {Array.from({ length: 5 }).map((_, s) => (
                            <Star
                              key={s}
                              size={15}
                              className="text-[#f2d49a]"
                              fill="#f2d49a"
                            />
                          ))}
                        </div>
                        <Quote
                          size={20}
                          className="text-[#d9b675]/30 group-hover:text-[#f2d49a]/60 transition-colors"
                          aria-hidden="true"
                        />
                      </div>

                      {/* Clean readable quote */}
                      <p className="text-[15px] text-[#f8f3e8]/90 leading-[1.7] mb-7 flex-1">
                        &ldquo;{t.quote}&rdquo;
                      </p>

                      {/* Author footer with initials badge */}
                      <div className="pt-4 border-t border-[#d9b675]/15 flex items-center gap-3.5">
                        <div className="h-10 w-10 shrink-0 rounded-full bg-[#061324] border border-[#d9b675]/45 flex items-center justify-center font-serif text-sm font-semibold text-[#f2d49a] group-hover:border-[#f2d49a] transition-colors">
                          {initials}
                        </div>
                        <div className="min-w-0">
                          <div className="font-serif text-base text-white truncate">
                            {t.author}
                          </div>
                          <div className="text-[11px] uppercase tracking-[0.14em] text-[#d9b675]/80 truncate">
                            {t.role}
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════
            BOTTOM NAVY SKYLINE BANNER CTA (#contact)
        ════════════════════════════════════════════════════════════ */}
        <section id="contact" className="relative overflow-hidden bg-[#061324] py-20 sm:py-24">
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
                "radial-gradient(640px 320px at 80% 50%, rgba(217,182,117,0.14) 0%, transparent 70%), linear-gradient(180deg, rgba(6,19,36,0.92) 0%, rgba(8,26,48,0.85) 50%, rgba(4,13,26,0.98) 100%)",
            }}
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.55, ease: EASE_LUXURY }}
            className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8"
          >
            <div className="rounded-[26px] border border-[#d9b675]/30 bg-[#081a30]/75 backdrop-blur-md p-8 sm:p-11 lg:p-12 shadow-[0_24px_60px_rgba(0,0,0,0.4)] flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="text-center lg:text-left max-w-2xl space-y-3">
                <span className="inline-block text-[11px] font-bold uppercase tracking-[0.22em] text-[#d9b675]">
                  Take The Next Step
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-[38px] text-white italic leading-[1.2]">
                  Ready to Build a More Profitable, Sustainable Real Estate Business?
                </h2>
                <p className="text-sm sm:text-base text-[#f8f3e8]/75 leading-relaxed">
                  Explore our educational programs, download your complimentary
                  guide, or schedule a private consultation today.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3.5 shrink-0 w-full lg:w-auto justify-center">
                <motion.button
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2, ease: EASE_LUXURY }}
                  type="button"
                  onClick={() => openGhlOrModal(GHL_CONFIG.waitlistUrl, "waitlist")}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-[14px] bg-champagne text-[#061324] font-bold text-sm sm:text-base shadow-[0_10px_28px_rgba(217,182,117,0.25)] hover:opacity-95 transition-opacity whitespace-nowrap"
                >
                  Get Started Now ›
                </motion.button>
                <motion.button
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2, ease: EASE_LUXURY }}
                  type="button"
                  onClick={() =>
                    openGhlOrModal(GHL_CONFIG.coachingCalendarUrl, "coaching")
                  }
                  className="w-full sm:w-auto px-7 py-3.5 rounded-[14px] bg-[#061324]/70 border border-[#d9b675]/50 text-[#f2d49a] hover:bg-[#0e2440] font-semibold text-sm sm:text-base transition-colors whitespace-nowrap"
                >
                  Schedule Call ›
                </motion.button>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      {/* ════════════════════════════════════════════════════════════
          EXECUTIVE MULTI-COLUMN FOOTER
      ════════════════════════════════════════════════════════════ */}
      <footer className="bg-[#040d1a] border-t border-[#d9b675]/15 pt-16 sm:pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-white/10">
            {/* Column 1: Brand & Social */}
            <div className="lg:col-span-4 space-y-5">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full border border-[#d9b675]/45 bg-[#0a1c34] flex items-center justify-center text-champagne font-serif font-bold text-sm">
                  RVM
                </div>
                <div>
                  <div className="font-serif text-lg text-[#f2d49a] font-bold leading-tight">
                    Realty Vision Mastery
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.24em] text-[#f8f3e8]/55 mt-0.5">
                    Academy™
                  </div>
                </div>
              </div>
              <p className="text-sm text-[#f8f3e8]/60 leading-relaxed max-w-sm">
                Strategic business education, practical AI systems, and
                executive mentorship for ambitious real estate professionals.
              </p>
              <div className="flex items-center gap-2.5 pt-1">
                <button
                  type="button"
                  aria-label="Facebook"
                  onClick={() => openGhlOrModal(GHL_CONFIG.social.facebook, "social")}
                  className="w-9 h-9 rounded-full border border-[#d9b675]/25 bg-[#0a1c34]/80 text-[#f2d49a]/80 hover:border-[#f2d49a]/70 hover:text-[#f2d49a] flex items-center justify-center transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M13.5 9H16V6h-2.5C11.57 6 10 7.57 10 9.5V11H8v3h2v7h3v-7h2.5l.5-3H13v-1.5c0-.28.22-.5.5-.5z" />
                  </svg>
                </button>
                <button
                  type="button"
                  aria-label="Instagram"
                  onClick={() => openGhlOrModal(GHL_CONFIG.social.instagram, "social")}
                  className="w-9 h-9 rounded-full border border-[#d9b675]/25 bg-[#0a1c34]/80 text-[#f2d49a]/80 hover:border-[#f2d49a]/70 hover:text-[#f2d49a] flex items-center justify-center transition-colors"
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
                  className="w-9 h-9 rounded-full border border-[#d9b675]/25 bg-[#0a1c34]/80 text-[#f2d49a]/80 hover:border-[#f2d49a]/70 hover:text-[#f2d49a] flex items-center justify-center transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                  </svg>
                </button>
                <button
                  type="button"
                  aria-label="YouTube"
                  onClick={() => openGhlOrModal(GHL_CONFIG.social.youtube, "social")}
                  className="w-9 h-9 rounded-full border border-[#d9b675]/25 bg-[#0a1c34]/80 text-[#f2d49a]/80 hover:border-[#f2d49a]/70 hover:text-[#f2d49a] flex items-center justify-center transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.82.42A2.5 2.5 0 0 0 2.42 7.19 26.2 26.2 0 0 0 2 12a26.2 26.2 0 0 0 .42 4.81 2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77A26.2 26.2 0 0 0 22 12a26.2 26.2 0 0 0-.42-4.81ZM10 15V9l5.2 3-5.2 3Z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#d9b675]/90 mb-5">
                Navigation
              </h3>
              <ul className="space-y-3 text-sm text-[#f8f3e8]/65">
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
            <div className="lg:col-span-3">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#d9b675]/90 mb-5">
                Programs &amp; Resources
              </h3>
              <ul className="space-y-3 text-sm text-[#f8f3e8]/65">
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
            <div className="lg:col-span-3">
              <div className="rounded-[18px] bg-[#08162a] border border-[#d9b675]/20 p-6 space-y-4">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#d9b675]/90">
                  Work With Monique Carter
                </h3>
                <p className="text-sm text-[#f8f3e8]/65 leading-relaxed">
                  Ready to build a scalable, systemized real estate enterprise?
                  Book a private advisory call or join priority enrollment.
                </p>
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2, ease: EASE_LUXURY }}
                  type="button"
                  onClick={() =>
                    openGhlOrModal(GHL_CONFIG.coachingCalendarUrl, "coaching")
                  }
                  className="w-full py-3 px-4 rounded-[12px] bg-[#0e2440] border border-[#d9b675]/45 text-[#f2d49a] hover:bg-[#132d50] hover:border-[#f2d49a]/75 font-semibold text-sm transition-colors"
                >
                  Schedule Consultation ›
                </motion.button>
              </div>
            </div>
          </div>

          <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#f8f3e8]/50">
            <p>© 2026 Realty Vision Mastery Academy™. All Rights Reserved.</p>
            <div className="flex items-center gap-6">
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

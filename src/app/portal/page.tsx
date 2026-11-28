"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  BookOpen,
  ClipboardCheck,
  Bot,
  Award,
  Users,
  Play,
  Pause,
  Headphones,
  CheckCircle2,
  Circle,
  Upload,
  FileText,
  Sparkles,
  MessageSquare,
  Send,
  ChevronDown,
  Cpu,
  Zap,
  PhoneCall,
  RotateCw,
  HelpCircle,
  Trophy,
  Download,
  ArrowRight,
  Clock,
} from "lucide-react";
import { ACADEMY_MODULES } from "@/config/siteData";
import { useAuth } from "@/context/AuthContext";
import PortalShell, { type PortalNavItem } from "@/components/portal/PortalShell";

type ErpSection =
  | "dashboard"
  | "curriculum"
  | "assignments"
  | "coach"
  | "certificates"
  | "community";

type LessonTab = "overview" | "quiz" | "rubric" | "assignment";

interface ChatMessage {
  id: string;
  sender: "coach" | "student";
  text: string;
}

const STUDENT_NAV: PortalNavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "curriculum", label: "My Curriculum", icon: BookOpen },
  { id: "assignments", label: "Assignments", icon: ClipboardCheck },
  { id: "coach", label: "AI Realty Coach", icon: Bot },
  { id: "certificates", label: "Certificates", icon: Award },
  { id: "community", label: "Community", icon: Users },
];

const RUBRIC_ROWS: Record<
  number,
  { criteria: string; developing: string; executive: string }[]
> = {
  1: [
    {
      criteria: "90-Day Vision Clarity",
      developing: "Vague income hopes without weekly targets",
      executive: "Written 90-day GCI & transaction cadence",
    },
    {
      criteria: "Ethical Standard",
      developing: "Ad-hoc client communication",
      executive: "Documented fiduciary & client-first promise",
    },
  ],
  2: [
    {
      criteria: "Profit Margin Discipline",
      developing: "Tracks gross GCI only",
      executive: "Tracks net margin & ROI per expense line",
    },
    {
      criteria: "Deal Reverse-Engineering",
      developing: "Guesses weekly activity",
      executive: "Knows exact conversations needed per closing",
    },
  ],
  3: [
    {
      criteria: "Market Positioning",
      developing: "Sounds like every generalist agent",
      executive: "Clear niche authority & proof-backed story",
    },
    {
      criteria: "Fee Confidence",
      developing: "Discounts commission under pressure",
      executive: "Commands full fee via documented value",
    },
  ],
  4: [
    {
      criteria: "Google Business Profile",
      developing: "Incomplete profile & rare reviews",
      executive: "Optimized GBP with steady verified reviews",
    },
    {
      criteria: "YouTube & VSL Assets",
      developing: "No evergreen video presence",
      executive: "Live VSL + weekly authority video cadence",
    },
  ],
  5: [
    {
      criteria: "Database Segmentation",
      developing: "Unorganized spreadsheet of contacts",
      executive: "Tagged Hot / Nurture / SOI CRM tiers",
    },
    {
      criteria: "Channel Economics",
      developing: "Buys leads without tracking CAC",
      executive: "Measures cost per appointment & net ROI",
    },
  ],
  6: [
    {
      criteria: "Follow-Up Cadence",
      developing: "Stops after 1–2 attempts",
      executive: "Consistent multi-touch follow-up system",
    },
    {
      criteria: "Core Workflows",
      developing: "Memory-based transaction steps",
      executive: "Repeatable contract-to-close checklists",
    },
  ],
  7: [
    {
      criteria: "CRM & Speed-to-Lead",
      developing: "Manual replies hours later",
      executive: "Sub-60-second automated lead engagement",
    },
    {
      criteria: "Missed-Call Capture",
      developing: "Lost voicemails during showings",
      executive: "Automated text-back & calendar sync",
    },
  ],
};

const ACADEMY_TECH_DEMOS = [
  {
    id: "overall",
    label: "Overall System",
    icon: Cpu,
    title: "Legion AI — Technology Used by the Academy",
    summary:
      "Educational walkthrough of how the Academy unifies CRM pipelines, automated nurture, and appointment scheduling in one command view.",
  },
  {
    id: "conversion",
    label: "Conversion Engine",
    icon: Zap,
    title: "Speed-to-Lead Conversion Engine",
    summary:
      "See how instant, helpful outreach within 30 seconds keeps buyer and seller inquiries engaged while you are in appointments.",
  },
  {
    id: "missed-call",
    label: "Missed-Call AI",
    icon: PhoneCall,
    title: "Missed-Call AI Assistant & Scheduler",
    summary:
      "Learn how missed-call text-back captures inquiries automatically and syncs consultations onto your calendar.",
  },
];

const COMMUNITY_WINS = [
  {
    member: "Elena R. · Managing Broker",
    badge: "Chapter 2 Win",
    win: "Trimmed \$1,450/mo in redundant software and rebuilt our team P&L using the Profit Model worksheet.",
    time: "2 hours ago",
  },
  {
    member: "Marcus T. · Luxury Specialist",
    badge: "Chapter 3 Win",
    win: "Used the Brand Messaging rubric to overhaul my listing pitch—signed a \$1.8M exclusive yesterday.",
    time: "Yesterday",
  },
  {
    member: "Danielle K. · Solo Agent",
    badge: "Chapter 5 Win",
    win: "Reactivated 14 past clients from my segmented sphere list and booked 3 listing consultations this week.",
    time: "3 days ago",
  },
];

const QUICK_PROMPTS = [
  "Why is branding important?",
  "How do I evaluate lead sources?",
  "How do I reverse-engineer my GCI?",
];

function getCoachReply(question: string): string {
  const q = question.toLowerCase();
  if (q.includes("brand")) {
    return "Branding is the foundation of trust, proof, and positioning. Before a client ever compares commission rates, your brand signals whether you are a trusted executive advisor or a replaceable commodity. Pair your personal story with verified proof—and refine your Chapter 3 positioning statement today.";
  }
  if (q.includes("lead")) {
    return "Never judge a lead source by raw clicks alone. Evaluate cost per conversation, speed-to-appointment, and net ROI per closing—and always prioritize your Sphere of Influence first, as covered in Chapter 5.";
  }
  if (q.includes("gci") || q.includes("reverse")) {
    return "Take your annual net income goal, add operating expenses, and divide by your average commission per side. That gives you your exact annual closings—then divide by 50 weeks and your conversion rate to know your weekly appointment target.";
  }
  return "Great question. Focus on consistent execution: review the current chapter's Flipcards, complete the Quick Quiz, and submit your Action Assignment so we can keep your 90-day momentum moving.";
}

export default function PortalPage() {
  const { user } = useAuth();
  const [activeSection, setActiveSection] = useState<string>("dashboard");
  const [darkWorkspace, setDarkWorkspace] = useState(false);

  const [curriculumOpen, setCurriculumOpen] = useState(true);
  const [expandedChapters, setExpandedChapters] = useState<number[]>([1, 2, 3]);
  const [activeChapterId, setActiveChapterId] = useState<number>(1);
  const [activeSubLessonId, setActiveSubLessonId] = useState<string>("1-1");
  const [completedSubLessons, setCompletedSubLessons] = useState<string[]>(["1-1"]);

  const [lessonTab, setLessonTab] = useState<LessonTab>("overview");
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioSpeed, setAudioSpeed] = useState<"1x" | "1.25x" | "1.5x">("1x");
  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});
  const [selectedQuizOption, setSelectedQuizOption] = useState<Record<number, number>>({});
  const [activeTechDemoId, setActiveTechDemoId] = useState<string>("overall");
  const [uploadedFiles, setUploadedFiles] = useState<Record<number, string>>({});
  const [uploadTargetChapter, setUploadTargetChapter] = useState<number>(2);
  const [certificateDownloaded, setCertificateDownloaded] = useState(false);

  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "pre-1",
      sender: "student",
      text: "Why is branding important?",
    },
    {
      id: "pre-2",
      sender: "coach",
      text: "Branding comes down to three pillars: trust, proof, and positioning. In competitive markets, clients choose the advisor who communicates clear authority before the listing appointment even begins. That is why Chapters 3 & 4 pair your story with measurable proof.",
    },
  ]);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const allSubLessons = ACADEMY_MODULES.flatMap((m) =>
    m.subLessons.map((s) => ({ ...s, moduleId: m.id }))
  );
  const totalLessons = allSubLessons.length;
  const completedCount = completedSubLessons.length;
  const progressPercent = Math.round((completedCount / totalLessons) * 100);

  const assignmentChapters = ACADEMY_MODULES.filter((m) => m.hasAssignment);
  const submittedCount = assignmentChapters.filter((m) => !!uploadedFiles[m.id]).length;
  const pendingCount = assignmentChapters.length - submittedCount;

  const activeChapter =
    ACADEMY_MODULES.find((m) => m.id === activeChapterId) ?? ACADEMY_MODULES[0];
  const activeSubLesson =
    activeChapter.subLessons.find((s) => s.id === activeSubLessonId) ??
    activeChapter.subLessons[0];
  const activeRubricRows = RUBRIC_ROWS[activeChapter.id] ?? RUBRIC_ROWS[1];
  const activeTechDemo =
    ACADEMY_TECH_DEMOS.find((d) => d.id === activeTechDemoId) ?? ACADEMY_TECH_DEMOS[0];

  const isChapterFullyDone = (chapterId: number) => {
    const ch = ACADEMY_MODULES.find((m) => m.id === chapterId);
    if (!ch) return false;
    return ch.subLessons.every((s) => completedSubLessons.includes(s.id));
  };

  const toggleChapterExpanded = (chapterId: number) => {
    setExpandedChapters((prev) =>
      prev.includes(chapterId) ? prev.filter((id) => id !== chapterId) : [...prev, chapterId]
    );
  };

  const selectLesson = (chapterId: number, subId: string) => {
    setActiveChapterId(chapterId);
    setActiveSubLessonId(subId);
    setIsPlayingAudio(false);
    if (!expandedChapters.includes(chapterId)) {
      setExpandedChapters((prev) => [...prev, chapterId]);
    }
  };

  const handleMarkCompleteAndContinue = () => {
    if (!completedSubLessons.includes(activeSubLesson.id)) {
      setCompletedSubLessons((prev) => [...prev, activeSubLesson.id]);
    }
    const currentIndex = allSubLessons.findIndex((s) => s.id === activeSubLesson.id);
    if (currentIndex >= 0 && currentIndex < allSubLessons.length - 1) {
      const next = allSubLessons[currentIndex + 1];
      selectLesson(next.moduleId, next.id);
    }
  };

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    chapterId: number
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedFiles((prev) => ({ ...prev, [chapterId]: file.name }));
  };

  const sendChatMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      { id: `s-${Date.now()}`, sender: "student", text: trimmed },
      { id: `c-${Date.now() + 1}`, sender: "coach", text: getCoachReply(trimmed) },
    ]);
    setChatInput("");
  };

  const cycleSpeed = () => {
    setAudioSpeed((prev) =>
      prev === "1x" ? "1.25x" : prev === "1.25x" ? "1.5x" : "1x"
    );
  };

  const quizAnswer = selectedQuizOption[activeChapter.id];
  const isQuizAnswered = quizAnswer !== undefined;
  const isQuizCorrect = quizAnswer === activeChapter.quiz.correctIndex;

  // Consistent Light Mode (white / slate-200 / slate-900) vs Dark Mode (#0B1424 / white/10 / white)
  const cardCls = darkWorkspace
    ? "bg-[#0B1424] border-white/10 text-white"
    : "bg-white border-slate-200 text-slate-900";
  const subCardCls = darkWorkspace
    ? "bg-white/5 border-white/10 text-slate-200"
    : "bg-slate-50 border-slate-200 text-slate-900";
  const mutedTextCls = darkWorkspace ? "text-slate-300" : "text-slate-500";
  const headingTextCls = darkWorkspace ? "text-white" : "text-slate-900";
  const accentTextCls = darkWorkspace ? "text-[#E9D49A]" : "text-[#9A7A2E]";

  const section = activeSection as ErpSection;

  return (
    <PortalShell
      portalTitle="RVM Academy LMS"
      roleLabel="Student"
      guardTitle="Student Portal Access"
      guardMessage="Please sign in on the Academy Login page (or pick a Demo Role) to access your 7-Chapter Student Portal."
      navItems={STUDENT_NAV}
      activeNavId={activeSection}
      onSelectNav={setActiveSection}
      darkWorkspace={darkWorkspace}
      onToggleDark={() => setDarkWorkspace((d) => !d)}
      progressPercent={progressPercent}
      sidebarFooter={
        <div className="rounded-xl bg-[#0B1F3A] border border-[#C9A24B]/30 p-3.5">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#E9D49A]">
            7-Chapter Progress
          </p>
          <p className="text-xs text-slate-300 mt-1">
            {completedCount} of {totalLessons} lessons completed
          </p>
        </div>
      }
    >
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={(e) => handleFileUpload(e, uploadTargetChapter)}
        className="hidden"
      />

      {/* ──────────────────────────────────────────────────────────
          1. DASHBOARD
      ────────────────────────────────────────────────────────── */}
      {section === "dashboard" && (
        <div className="max-w-5xl mx-auto space-y-6">
          <div>
            <p className={`text-xs font-bold uppercase tracking-[0.22em] ${accentTextCls}`}>
              Welcome Back, {user?.name ?? "Alex Rivera"}
            </p>
            <h1
              className={`text-2xl sm:text-3xl mt-1 ${headingTextCls}`}
              style={{ fontFamily: "var(--font-display)" }}
            >
              Executive Learning Dashboard
            </h1>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { label: "Course Progress", value: `${progressPercent}%`, sub: "Across 7 Core Chapters" },
              { label: "Lessons Completed", value: `${completedCount} / ${totalLessons}`, sub: "Audio & Video Lessons" },
              { label: "Pending Assignments", value: String(pendingCount), sub: `${submittedCount} Submitted` },
            ].map((kpi) => (
              <div key={kpi.label} className={`rounded-2xl border p-5 shadow-sm ${cardCls}`}>
                <p className={`text-xs font-bold uppercase tracking-wider ${mutedTextCls}`}>
                  {kpi.label}
                </p>
                <div
                  className={`text-3xl mt-2 ${headingTextCls}`}
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {kpi.value}
                </div>
                <p className={`text-xs mt-1 ${accentTextCls}`}>{kpi.sub}</p>
              </div>
            ))}
          </div>

          {/* Continue Learning Card */}
          <div className={`rounded-2xl border p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 ${cardCls}`}>
            <div className="space-y-2 max-w-xl">
              <span className={`inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] ${accentTextCls}`}>
                <Sparkles size={12} />
                Continue Learning · Chapter {activeChapter.id}
              </span>
              <h2
                className={`text-2xl sm:text-3xl ${headingTextCls}`}
                style={{ fontFamily: "var(--font-display)" }}
              >
                {activeSubLesson.title}
              </h2>
              <p className={`text-sm ${mutedTextCls}`}>{activeChapter.description}</p>
            </div>

            <button
              onClick={() => setActiveSection("curriculum")}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl btn-gold-shimmer font-bold text-xs uppercase tracking-wider flex-shrink-0"
            >
              Resume Lesson
              <ArrowRight size={15} />
            </button>
          </div>

          {/* Recent Activity */}
          <div className={`rounded-2xl border p-6 shadow-sm ${cardCls}`}>
            <h3
              className={`text-lg mb-4 ${headingTextCls}`}
              style={{ fontFamily: "var(--font-display)" }}
            >
              Recent Activity
            </h3>
            <div className="space-y-3">
              {[
                { title: "Completed Lesson 1-1: Welcome & 28-Year Leadership Journey", time: "Today" },
                { title: "Asked AI Realty Coach: \"Why is branding important?\"", time: "Today" },
                { title: "Unlocked 7-Chapter Coursebox LXP Curriculum", time: "This week" },
              ].map((act) => (
                <div
                  key={act.title}
                  className={`rounded-xl border px-4 py-3 flex items-center justify-between gap-4 text-xs sm:text-sm ${subCardCls}`}
                >
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 size={15} className="text-[#C9A24B] flex-shrink-0" />
                    <span>{act.title}</span>
                  </div>
                  <span className={`text-xs flex-shrink-0 ${mutedTextCls}`}>{act.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ──────────────────────────────────────────────────────────
          2. MY CURRICULUM (7-CHAPTER COURSEBOX PLAYER)
      ────────────────────────────────────────────────────────── */}
      {section === "curriculum" && (
        <div className="max-w-7xl mx-auto grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div className={`xl:col-span-4 rounded-2xl border overflow-hidden shadow-sm ${cardCls}`}>
            <button
              onClick={() => setCurriculumOpen((o) => !o)}
              className="w-full px-5 py-4 bg-[#0B1F3A] text-white flex items-center justify-between border-b border-[#C9A24B]/25"
            >
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E9D49A]">
                7-Chapter Curriculum
              </span>
              <ChevronDown
                size={16}
                className={`text-[#E9D49A] transition-transform ${
                  curriculumOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {curriculumOpen && (
              <div className="p-3 space-y-2 max-h-[70vh] overflow-y-auto">
                {ACADEMY_MODULES.map((ch) => {
                  const isExpanded = expandedChapters.includes(ch.id);
                  const isDone = isChapterFullyDone(ch.id);
                  return (
                    <div key={ch.id} className={`rounded-xl border overflow-hidden ${subCardCls}`}>
                      <button
                        onClick={() => toggleChapterExpanded(ch.id)}
                        className="w-full px-3.5 py-3 flex items-start gap-2.5 text-left"
                      >
                        <span className="mt-0.5 flex-shrink-0">
                          {isDone ? (
                            <CheckCircle2 size={16} className="text-emerald-500" />
                          ) : (
                            <Circle size={16} className={mutedTextCls} />
                          )}
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className={`text-[10px] font-bold uppercase tracking-[0.18em] ${accentTextCls}`}>
                            Chapter {ch.id}
                          </div>
                          <div className="text-xs font-semibold leading-snug mt-0.5">
                            {ch.title}
                          </div>
                        </div>
                        <ChevronDown
                          size={14}
                          className={`mt-1 transition-transform ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {isExpanded && (
                        <div className="px-2 pb-2 space-y-1 border-t border-slate-200/20 pt-1.5">
                          {ch.subLessons.map((sub) => {
                            const subDone = completedSubLessons.includes(sub.id);
                            const subActive = sub.id === activeSubLesson.id;
                            return (
                              <button
                                key={sub.id}
                                onClick={() => selectLesson(ch.id, sub.id)}
                                className={[
                                  "w-full px-2.5 py-2 rounded-lg text-left flex items-center justify-between gap-2 text-xs transition-colors",
                                  subActive
                                    ? "bg-[#0B1F3A] text-[#E9D49A] font-semibold"
                                    : "hover:bg-[#C9A24B]/10",
                                ].join(" ")}
                              >
                                <div className="flex items-center gap-2 min-w-0">
                                  {subDone ? (
                                    <CheckCircle2 size={13} className="text-emerald-500 flex-shrink-0" />
                                  ) : (
                                    <Circle size={13} className="opacity-50 flex-shrink-0" />
                                  )}
                                  <span className="truncate">{sub.title}</span>
                                </div>
                                <span className="text-[10px] opacity-75 flex-shrink-0">
                                  {sub.duration}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="xl:col-span-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className={`text-xs font-bold uppercase tracking-[0.2em] ${accentTextCls}`}>
                  Chapter {activeChapter.id} · {activeChapter.subtitle}
                </p>
                <h2
                  className={`text-2xl mt-0.5 ${headingTextCls}`}
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {activeSubLesson.title}
                </h2>
              </div>

              <button
                onClick={handleMarkCompleteAndContinue}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl btn-gold-shimmer font-bold text-xs uppercase tracking-wider flex-shrink-0"
              >
                <CheckCircle2 size={15} />
                Mark Complete &amp; Continue
              </button>
            </div>

            {/* 16:9 Cinema Video Player */}
            <div className="rounded-2xl border border-[#C9A24B]/45 bg-[#061226] overflow-hidden shadow-lg">
              <div className="h-px w-full bg-gold-metallic" />
              <div className="relative aspect-video w-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#0B1F3A] via-[#061226] to-[#061226]">
                <span className="w-16 h-16 rounded-full bg-gold-metallic flex items-center justify-center shadow-[0_0_32px_rgba(201,162,75,0.45)] mb-3">
                  <Play size={24} className="text-[#061226] ml-1" fill="#061226" />
                </span>
                <p className="text-[#E9D49A] text-xs font-bold uppercase tracking-[0.22em]">
                  Cinema Lesson Player · {activeSubLesson.duration}
                </p>
                <p
                  className="text-white text-lg sm:text-xl mt-1"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {activeSubLesson.title}
                </p>
              </div>
            </div>

            {/* Executive Audio Player Bar */}
            {activeChapter.hasAudio && (
              <div className={`rounded-xl border p-4 flex flex-col sm:flex-row sm:items-center gap-4 shadow-sm ${cardCls}`}>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setIsPlayingAudio((p) => !p)}
                    className="w-10 h-10 rounded-full bg-gold-metallic flex items-center justify-center text-[#061226] flex-shrink-0"
                    aria-label={isPlayingAudio ? "Pause audio lesson" : "Play audio lesson"}
                  >
                    {isPlayingAudio ? (
                      <Pause size={16} fill="#061226" />
                    ) : (
                      <Play size={16} className="ml-0.5" fill="#061226" />
                    )}
                  </button>
                  <div>
                    <div className={`flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] ${accentTextCls}`}>
                      <Headphones size={11} />
                      Executive Audio Mode
                    </div>
                    <div className={`text-xs font-medium ${headingTextCls}`}>
                      {activeSubLesson.title}
                    </div>
                  </div>
                </div>

                <div className="flex-1 flex items-center gap-3">
                  <span className={`text-[11px] font-mono ${accentTextCls}`}>02:14</span>
                  <div className="flex-1 h-2 rounded-full bg-slate-200 dark:bg-[#061226] overflow-hidden">
                    <motion.div
                      className="h-full bg-gold-metallic rounded-full"
                      animate={isPlayingAudio ? { width: ["26%", "68%"] } : { width: "26%" }}
                      transition={
                        isPlayingAudio
                          ? { duration: 12, ease: "linear", repeat: Infinity }
                          : { duration: 0.3 }
                      }
                    />
                  </div>
                  <span className={`text-[11px] font-mono ${mutedTextCls}`}>
                    {activeSubLesson.duration}
                  </span>
                </div>

                <button
                  onClick={cycleSpeed}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-bold transition-colors self-start sm:self-auto ${subCardCls}`}
                >
                  {audioSpeed}
                </button>
              </div>
            )}

            {/* Chapter 7 Strict Educational Rule: ZERO external pricing */}
            {activeChapter.hidePricing && (
              <div className={`rounded-2xl border p-6 shadow-sm ${cardCls}`}>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div>
                    <p className={`text-[10px] font-bold uppercase tracking-[0.22em] ${accentTextCls}`}>
                      Chapter 7 Educational Showcase
                    </p>
                    <h3
                      className={`text-xl ${headingTextCls}`}
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      Technology Used by the Academy
                    </h3>
                  </div>
                  <span className={`px-3 py-1 rounded-full border text-[11px] font-semibold ${subCardCls}`}>
                    Educational Reference Only
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-4">
                  {ACADEMY_TECH_DEMOS.map((demo) => {
                    const Icon = demo.icon;
                    const isSelected = demo.id === activeTechDemo.id;
                    return (
                      <button
                        key={demo.id}
                        onClick={() => setActiveTechDemoId(demo.id)}
                        className={[
                          "p-3 rounded-xl border text-left flex items-center gap-2.5 transition-all",
                          isSelected
                            ? "bg-[#0B1F3A] border-[#C9A24B] text-white"
                            : subCardCls,
                        ].join(" ")}
                      >
                        <Icon
                          size={16}
                          className={isSelected ? "text-[#E9D49A]" : "text-[#9A7A2E]"}
                        />
                        <span className="text-xs font-semibold">{demo.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className={`rounded-xl border p-4 ${subCardCls}`}>
                  <p className={`text-sm font-bold mb-1 ${headingTextCls}`}>
                    {activeTechDemo.title}
                  </p>
                  <p className={`text-xs sm:text-sm leading-relaxed ${mutedTextCls}`}>
                    {activeTechDemo.summary}
                  </p>
                </div>
              </div>
            )}

            {/* 4-Tab Lesson Workspace */}
            <div className={`rounded-2xl border shadow-sm overflow-hidden ${cardCls}`}>
              <div className="border-b border-slate-200/20 px-4 pt-3 flex flex-wrap gap-2">
                {(
                  [
                    { id: "overview", label: "Overview & Flipcards" },
                    { id: "quiz", label: "Quick Quiz" },
                    { id: "rubric", label: "Action Rubric" },
                    { id: "assignment", label: "Assignment" },
                  ] as const
                ).map((tab) => {
                  const isActive = lessonTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setLessonTab(tab.id)}
                      className={[
                        "px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-t-lg border-b-2 transition-colors",
                        isActive
                          ? `border-[#C9A24B] ${headingTextCls}`
                          : `border-transparent ${mutedTextCls}`,
                      ].join(" ")}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="p-6">
                {lessonTab === "overview" && (
                  <div className="space-y-6">
                    <div>
                      <h3
                        className={`text-lg mb-2 ${headingTextCls}`}
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        Chapter Overview &amp; Key Takeaways
                      </h3>
                      <p className={`text-sm leading-relaxed ${mutedTextCls}`}>
                        {activeChapter.description}
                      </p>
                    </div>

                    <div>
                      <p className={`text-xs font-bold uppercase tracking-[0.18em] mb-3 ${accentTextCls}`}>
                        Interactive Concept Flipcards (Click to Flip)
                      </p>
                      <div className="grid gap-4 md:grid-cols-2">
                        {activeChapter.flipcards.map((card, idx) => {
                          const key = activeChapter.id * 10 + idx;
                          const isFlipped = !!flippedCards[key];
                          return (
                            <button
                              key={card.front}
                              onClick={() =>
                                setFlippedCards((prev) => ({ ...prev, [key]: !prev[key] }))
                              }
                              className={[
                                "text-left rounded-xl border p-5 min-h-[135px] flex flex-col justify-between transition-all",
                                isFlipped
                                  ? "bg-[#0B1F3A] border-[#C9A24B] text-white"
                                  : subCardCls,
                              ].join(" ")}
                            >
                              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em]">
                                <span className={isFlipped ? "text-[#E9D49A]" : accentTextCls}>
                                  {isFlipped ? "Definition" : "Key Concept"}
                                </span>
                                <RotateCw size={13} />
                              </div>
                              <p className="text-sm font-semibold leading-relaxed mt-3">
                                {isFlipped ? card.back : card.front}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {lessonTab === "quiz" && (
                  <div className="space-y-5 max-w-2xl">
                    <div className={`flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] ${accentTextCls}`}>
                      <HelpCircle size={14} />
                      Knowledge Check · Chapter {activeChapter.id}
                    </div>
                    <h3
                      className={`text-xl ${headingTextCls}`}
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {activeChapter.quiz.question}
                    </h3>

                    <div className="space-y-2.5">
                      {activeChapter.quiz.options.map((opt, idx) => {
                        const isSelected = quizAnswer === idx;
                        const isRight = idx === activeChapter.quiz.correctIndex;
                        let style = subCardCls;
                        if (isQuizAnswered) {
                          if (isRight) {
                            style = "bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold";
                          } else if (isSelected) {
                            style = "bg-red-50 border-red-300 text-red-900";
                          }
                        }
                        return (
                          <button
                            key={opt}
                            onClick={() =>
                              setSelectedQuizOption((prev) => ({
                                ...prev,
                                [activeChapter.id]: idx,
                              }))
                            }
                            className={`w-full text-left px-4 py-3.5 rounded-xl border text-sm transition-colors ${style}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {isQuizAnswered && (
                      <div
                        className={[
                          "rounded-xl border p-4 text-sm",
                          isQuizCorrect
                            ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                            : "bg-amber-50 border-amber-200 text-amber-900",
                        ].join(" ")}
                      >
                        <p className="font-bold mb-1">
                          {isQuizCorrect
                            ? "Coach Feedback: Spot On!"
                            : "Coach Feedback: Let's Refine That"}
                        </p>
                        <p>{activeChapter.quiz.explanation}</p>
                      </div>
                    )}
                  </div>
                )}

                {lessonTab === "rubric" && (
                  <div className="space-y-4">
                    <div className={`flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] ${accentTextCls}`}>
                      <ClipboardCheck size={14} />
                      Executive Self-Assessment Rubric
                    </div>
                    <div className={`overflow-x-auto rounded-xl border ${darkWorkspace ? "border-white/10" : "border-slate-200"}`}>
                      <table className="w-full text-left border-collapse text-sm">
                        <thead>
                          <tr className="bg-[#0B1F3A] text-white text-xs uppercase tracking-wider">
                            <th className="py-3 px-4">Criteria</th>
                            <th className="py-3 px-4">Developing</th>
                            <th className="py-3 px-4 text-[#E9D49A]">Executive Standard</th>
                          </tr>
                        </thead>
                        <tbody className={`divide-y ${darkWorkspace ? "divide-white/10 bg-[#0B1424] text-slate-200" : "divide-slate-200 bg-white text-slate-900"}`}>
                          {activeRubricRows.map((row) => (
                            <tr key={row.criteria}>
                              <td className="py-3.5 px-4 font-semibold">{row.criteria}</td>
                              <td className={`py-3.5 px-4 ${mutedTextCls}`}>{row.developing}</td>
                              <td className="py-3.5 px-4 font-medium">{row.executive}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {lessonTab === "assignment" && (
                  <div className="space-y-4">
                    {!activeChapter.hasAssignment ? (
                      <div className={`rounded-xl border p-6 text-sm ${subCardCls}`}>
                        Chapter 1 is your executive orientation—review the Flipcards and
                        Quick Quiz, then click <strong>Mark Complete &amp; Continue</strong>.
                      </div>
                    ) : (
                      <>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <h3
                              className={`text-lg ${headingTextCls}`}
                              style={{ fontFamily: "var(--font-display)" }}
                            >
                              Chapter {activeChapter.id} Action Assignment
                            </h3>
                            <p className={`text-xs ${mutedTextCls}`}>
                              Upload your completed worksheet for Coach Review (PDF / DOCX).
                            </p>
                          </div>
                          {uploadedFiles[activeChapter.id] && (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-700 text-xs font-bold">
                              <CheckCircle2 size={13} />
                              Submitted for Coach Review
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            setUploadTargetChapter(activeChapter.id);
                            fileInputRef.current?.click();
                          }}
                          className={`w-full rounded-xl border-2 border-dashed border-[#C9A24B]/55 hover:border-[#C9A24B] p-8 text-center transition-colors flex flex-col items-center gap-2 ${subCardCls}`}
                        >
                          <Upload size={26} className={accentTextCls} />
                          <span className="text-sm font-semibold">
                            {uploadedFiles[activeChapter.id]
                              ? "Replace Uploaded Worksheet"
                              : "Drag & Drop or Click to Upload (PDF / DOCX)"}
                          </span>
                        </button>

                        {uploadedFiles[activeChapter.id] && (
                          <div className={`flex items-center gap-2.5 px-4 py-3 rounded-xl border text-xs ${subCardCls}`}>
                            <FileText size={15} className={accentTextCls} />
                            <span className="font-semibold truncate">
                              {uploadedFiles[activeChapter.id]}
                            </span>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ──────────────────────────────────────────────────────────
          3. ASSIGNMENTS
      ────────────────────────────────────────────────────────── */}
      {section === "assignments" && (
        <div className="max-w-5xl mx-auto space-y-6">
          <div>
            <p className={`text-xs font-bold uppercase tracking-[0.22em] ${accentTextCls}`}>
              Chapter Deliverables
            </p>
            <h1
              className={`text-2xl sm:text-3xl mt-1 ${headingTextCls}`}
              style={{ fontFamily: "var(--font-display)" }}
            >
              Action Assignments &amp; Submissions
            </h1>
          </div>

          <div className="space-y-4">
            {assignmentChapters.map((ch) => {
              const fileName = uploadedFiles[ch.id];
              return (
                <div
                  key={ch.id}
                  className={`rounded-2xl border p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 ${cardCls}`}
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`text-xs font-bold uppercase tracking-wider ${accentTextCls}`}>
                        Chapter {ch.id}
                      </span>
                      {fileName ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-700 text-[11px] font-bold">
                          <CheckCircle2 size={12} />
                          Submitted for Coach Review
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-bold">
                          <Clock size={12} />
                          Pending Submission
                        </span>
                      )}
                    </div>
                    <h3
                      className={`text-lg ${headingTextCls}`}
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {ch.title}
                    </h3>
                    <p className={`text-xs ${mutedTextCls}`}>
                      {fileName ? `Uploaded: ${fileName}` : ch.subtitle}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setUploadTargetChapter(ch.id);
                      fileInputRef.current?.click();
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl btn-gold-shimmer text-xs font-bold uppercase tracking-wider flex-shrink-0 self-start md:self-center"
                  >
                    <Upload size={14} />
                    {fileName ? "Replace PDF / DOCX" : "Upload PDF / DOCX"}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ──────────────────────────────────────────────────────────
          4. AI REALTY COACH (RESPECTS LIGHT / DARK MODE)
      ────────────────────────────────────────────────────────── */}
      {section === "coach" && (
        <div className="max-w-4xl mx-auto">
          <div className={`rounded-2xl border overflow-hidden shadow-sm flex flex-col h-[72vh] min-h-[520px] ${cardCls}`}>
            <div className={`p-5 border-b flex items-center gap-3 ${darkWorkspace ? "border-white/10 bg-[#061226]" : "border-slate-200 bg-slate-50"}`}>
              <div className="w-10 h-10 rounded-full bg-gold-metallic flex items-center justify-center text-[#061226]">
                <Bot size={20} />
              </div>
              <div>
                <h2
                  className={`text-lg ${headingTextCls}`}
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  24/7 AI Realty Coach
                </h2>
                <p className={`text-xs ${accentTextCls}`}>
                  Trained on Monique Carter&apos;s 28+ Years of Executive Methodology
                </p>
              </div>
            </div>

            <div className={`p-3.5 border-b flex flex-wrap gap-2 ${darkWorkspace ? "border-white/10" : "border-slate-200"}`}>
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => sendChatMessage(prompt)}
                  className={`px-3.5 py-1.5 rounded-full border text-xs font-medium transition-colors ${subCardCls} hover:border-[#C9A24B]`}
                >
                  {prompt}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === "student" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={[
                      "max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
                      msg.sender === "student"
                        ? "bg-[#b91c1c] text-white"
                        : darkWorkspace
                          ? "bg-white/5 border border-white/10 text-slate-100"
                          : "bg-slate-50 border border-slate-200 text-slate-900",
                    ].join(" ")}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendChatMessage(chatInput);
              }}
              className={`p-4 border-t flex items-center gap-2.5 ${darkWorkspace ? "border-white/10 bg-[#061226]" : "border-slate-200 bg-slate-50"}`}
            >
              <div className="relative flex-1">
                <MessageSquare
                  size={15}
                  className={`absolute left-3.5 top-1/2 -translate-y-1/2 ${mutedTextCls}`}
                />
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Ask Monique's AI Coach about branding, GCI, or leads..."
                  className={`w-full pl-10 pr-4 py-3 rounded-xl border focus:border-[#C9A24B] focus:outline-none text-sm ${
                    darkWorkspace
                      ? "bg-[#0B1424] border-white/10 text-white placeholder-slate-400"
                      : "bg-white border-slate-200 text-slate-900 placeholder-slate-400"
                  }`}
                />
              </div>
              <button
                type="submit"
                aria-label="Send message"
                className="p-3 rounded-xl bg-gold-metallic text-[#061226] hover:opacity-90"
              >
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ──────────────────────────────────────────────────────────
          5. CERTIFICATES (RESPECTS LIGHT / DARK MODE)
      ────────────────────────────────────────────────────────── */}
      {section === "certificates" && (
        <div className="max-w-3xl mx-auto">
          <div className={`rounded-3xl border-2 border-[#C9A24B] p-8 sm:p-12 text-center shadow-sm ${cardCls}`}>
            <div className="w-16 h-16 rounded-full bg-gold-metallic mx-auto flex items-center justify-center text-[#061226] mb-5">
              <Award size={32} />
            </div>
            <p className={`text-xs font-bold uppercase tracking-[0.26em] mb-2 ${accentTextCls}`}>
              Certificate of Executive Mastery
            </p>
            <h1
              className="text-3xl sm:text-4xl gold-shimmer-text mb-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Realty Vision Mastery Academy™
            </h1>
            <p className={`text-sm max-w-md mx-auto mb-6 ${mutedTextCls}`}>
              Presented to <strong className={headingTextCls}>{user?.name ?? "Alex Rivera"}</strong>{" "}
              upon completing all 7 Core Executive Chapters, Knowledge Checks,
              and Action Assignments.
            </p>

            <div className={`inline-block px-6 py-2.5 rounded-xl border text-xs font-semibold mb-8 ${subCardCls}`}>
              Current Completion: {progressPercent}% ({completedCount} of {totalLessons} Lessons)
            </div>

            <div>
              <button
                onClick={() => setCertificateDownloaded(true)}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl btn-gold-shimmer font-bold text-xs uppercase tracking-wider"
              >
                <Download size={15} />
                {certificateDownloaded
                  ? "Certificate Preview Prepared"
                  : "Download Certificate Preview"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ──────────────────────────────────────────────────────────
          6. COMMUNITY
      ────────────────────────────────────────────────────────── */}
      {section === "community" && (
        <div className="max-w-5xl mx-auto space-y-6">
          <div className={`rounded-2xl border p-6 sm:p-8 shadow-sm ${cardCls}`}>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-200/20">
              <div>
                <div className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] mb-2 ${accentTextCls}`}>
                  <Users size={15} />
                  Phase 2 Rollout
                </div>
                <h2
                  className={`text-2xl sm:text-3xl ${headingTextCls}`}
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Academy Community &amp; Wins{" "}
                  <span className="gold-shimmer-text">(Phase 2 Preview)</span>
                </h2>
              </div>
              <div className={`px-4 py-2.5 rounded-xl border text-xs font-medium ${subCardCls}`}>
                Slack &amp; Private Member Feed launching in Phase 2
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {COMMUNITY_WINS.map((item) => (
                <div key={item.member} className={`rounded-2xl border p-6 flex flex-col ${subCardCls}`}>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0B1F3A] text-[#E9D49A] text-[10px] font-bold uppercase">
                      <Trophy size={11} />
                      {item.badge}
                    </span>
                    <span className={`text-[11px] ${mutedTextCls}`}>{item.time}</span>
                  </div>
                  <p className="text-sm leading-relaxed mb-4 flex-1">&ldquo;{item.win}&rdquo;</p>
                  <div className={`text-xs font-semibold pt-3 border-t border-slate-200/20 ${accentTextCls}`}>
                    {item.member}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </PortalShell>
  );
}

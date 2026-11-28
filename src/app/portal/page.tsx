"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Pause,
  Headphones,
  ClipboardCheck,
  CheckCircle2,
  Circle,
  Upload,
  FileText,
  Sparkles,
  MessageSquare,
  Send,
  X,
  Users,
  Trophy,
  Cpu,
  Zap,
  PhoneCall,
  Bot,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WaitlistModal from "@/components/ui/WaitlistModal";
import LuxuryBackdrop from "@/components/ui/LuxuryBackdrop";
import { ACADEMY_MODULES } from "@/config/siteData";

type PortalTab = "curriculum" | "community";

interface ChatMessage {
  id: string;
  sender: "coach" | "student";
  text: string;
}

const MODULE_RUBRICS: Record<number, { title: string; criteria: string[] }> = {
  1: {
    title: "Vision & 90-Day Milestone Rubric",
    criteria: [
      "Define annual GCI target and weekly transaction cadence",
      "Identify top 3 personal bottlenecks holding back scale",
      "Commit to weekly audio + assignment execution blocks",
    ],
  },
  2: {
    title: "Profit Model & Overhead Audit Rubric",
    criteria: [
      "Calculate true net margin per closed transaction",
      "Audit recurring subscriptions and eliminate low-ROI spend",
      "Map target split between solo production and leverage",
    ],
  },
  3: {
    title: "Brand Messaging & Authority Rubric",
    criteria: [
      "Craft a 1-sentence niche authority positioning statement",
      "Align listing presentation visuals with luxury standards",
      "Publish 2 authority-building market insights per week",
    ],
  },
  4: {
    title: "Lead Conversion & Pipeline Rubric",
    criteria: [
      "Segment CRM database into Hot, Nurture, and SOI tiers",
      "Deploy 3-touch follow-up cadence for every new inquiry",
      "Track lead-to-appointment conversion ratio weekly",
    ],
  },
  5: {
    title: "Academy Technology Implementation Rubric",
    criteria: [
      "Map how speed-to-lead automation supports your CRM",
      "Configure missed-call follow-up expectations in your workflow",
      "Document your repeatable tech routine in the module worksheet",
    ],
  },
};

const ACADEMY_TECH_DEMOS = [
  {
    id: "overall",
    label: "Overall System",
    icon: Cpu,
    title: "Legion AI — Academy Command Overview",
    summary:
      "Educational walkthrough of how the Academy organizes CRM pipelines, automated nurture, and appointment scheduling under one roof.",
  },
  {
    id: "conversion",
    label: "Conversion",
    icon: Zap,
    title: "Speed-to-Lead Conversion Workflow",
    summary:
      "See how instant, helpful outreach within 30 seconds keeps prospects engaged while you are in client meetings.",
  },
  {
    id: "missed-call",
    label: "Missed-Call AI",
    icon: PhoneCall,
    title: "Missed-Call Assistant & Calendar Sync",
    summary:
      "Learn how missed-call text-back captures buyer and seller inquiries automatically without disrupting showings.",
  },
];

const COMMUNITY_WINS = [
  {
    member: "Elena R. · Managing Broker",
    badge: "Module 2 Win",
    win: "Trimmed \$1,450/mo in redundant software and rebuilt our team P&L using the Profit Model worksheet.",
    time: "2 hours ago",
  },
  {
    member: "Marcus T. · Luxury Specialist",
    badge: "Module 3 Win",
    win: "Used the Brand Messaging rubric to overhaul my listing pitch—signed a \$1.8M exclusive yesterday.",
    time: "Yesterday",
  },
  {
    member: "Danielle K. · Solo Agent",
    badge: "Module 4 Win",
    win: "Reactivated 14 past clients from my segmented sphere list and booked 3 listing consultations this week.",
    time: "3 days ago",
  },
];

const QUICK_PROMPTS = [
  "Why is branding important?",
  "How do I evaluate lead sources?",
  "How do I structure my 90-day GCI plan?",
];

function getCoachReply(question: string): string {
  const q = question.toLowerCase();
  if (q.includes("brand")) {
    return "In luxury and competitive markets, branding is what separates a commodity agent from the undisputed advisor. When your messaging clearly communicates who you serve and the standard you uphold, clients choose you before fees ever come up. Start with Module 3's Brand Messaging rubric and refine your 1-sentence positioning statement.";
  }
  if (q.includes("lead")) {
    return "Evaluate every lead source on three metrics: cost per conversation, speed-to-appointment, and net profit per closing—not just raw lead volume. Compare your Sphere of Influence (highest margin) against paid channels inside Module 4's pipeline worksheet.";
  }
  if (q.includes("90-day") || q.includes("gci") || q.includes("plan")) {
    return "Reverse-engineer your 90-day GCI goal: divide your target income by average commission per side to get required closings, then multiply by your conversion ratio to know your exact weekly conversations. Keep it visible every morning.";
  }
  return "Great question. Focus on execution consistency: pick one high-leverage action from your current module's rubric, block 45 minutes on your calendar today, and upload your completed worksheet so we can track your momentum.";
}

export default function PortalPage() {
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<PortalTab>("curriculum");
  const [activeModuleId, setActiveModuleId] = useState<number>(ACADEMY_MODULES[0].id);
  const [completedModules, setCompletedModules] = useState<number[]>([1]);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [activeTechDemoId, setActiveTechDemoId] = useState<string>("overall");
  const [uploadedFiles, setUploadedFiles] = useState<Record<number, string>>({});
  const [isCoachOpen, setIsCoachOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "coach",
      text: "Welcome to your Student Portal! I'm your AI Realty Coach, trained on Monique Carter's 28+ years of executive real estate methodology. What are we tackling today?",
    },
  ]);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeModule =
    ACADEMY_MODULES.find((m) => m.id === activeModuleId) ?? ACADEMY_MODULES[0];
  const isModuleCompleted = completedModules.includes(activeModule.id);
  const progressPercent = Math.round(
    (completedModules.length / ACADEMY_MODULES.length) * 100
  );
  const activeRubric = MODULE_RUBRICS[activeModule.id] ?? MODULE_RUBRICS[1];
  const activeTechDemo =
    ACADEMY_TECH_DEMOS.find((d) => d.id === activeTechDemoId) ?? ACADEMY_TECH_DEMOS[0];

  const toggleModuleComplete = (id: number) => {
    setCompletedModules((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedFiles((prev) => ({ ...prev, [activeModule.id]: file.name }));
  };

  const sendChatMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const studentMsg: ChatMessage = {
      id: `s-${Date.now()}`,
      sender: "student",
      text: trimmed,
    };
    const coachMsg: ChatMessage = {
      id: `c-${Date.now() + 1}`,
      sender: "coach",
      text: getCoachReply(trimmed),
    };
    setMessages((prev) => [...prev, studentMsg, coachMsg]);
    setChatInput("");
  };

  return (
    <>
      <Navbar onOpenWaitlist={() => setIsWaitlistOpen(true)} />
      <WaitlistModal isOpen={isWaitlistOpen} onClose={() => setIsWaitlistOpen(false)} />

      <main className="min-h-screen bg-[#F3F6FA]">
        {/* ════════════════════════════════════════════════════════════
            1. EXECUTIVE LMS HEADER & PROGRESS TRACKER (DARK NAVY)
        ════════════════════════════════════════════════════════════ */}
        <section className="relative overflow-hidden border-b border-[#C9A24B]/25 py-7">
          <LuxuryBackdrop />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div>
                <p className="text-[#E9D49A] text-[10px] font-bold uppercase tracking-[0.24em] mb-1">
                  Executive Learning Portal
                </p>
                <h1
                  className="text-xl sm:text-2xl text-white"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Realty Vision Mastery Academy —{" "}
                  <span className="gold-shimmer-text">Student Portal</span>
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex rounded-lg border border-[#C9A24B]/35 bg-[#061226]/85 p-1">
                  <button
                    onClick={() => setActiveTab("curriculum")}
                    className={[
                      "px-4 py-2 rounded-md text-xs font-semibold transition-all",
                      activeTab === "curriculum"
                        ? "bg-gold-metallic text-[#061226]"
                        : "text-slate-200 hover:text-white",
                    ].join(" ")}
                  >
                    Curriculum
                  </button>
                  <button
                    onClick={() => setActiveTab("community")}
                    className={[
                      "px-4 py-2 rounded-md text-xs font-semibold transition-all",
                      activeTab === "community"
                        ? "bg-gold-metallic text-[#061226]"
                        : "text-slate-200 hover:text-white",
                    ].join(" ")}
                  >
                    Community (Preview)
                  </button>
                </div>

                <button
                  onClick={() => setIsCoachOpen(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg btn-gold-shimmer font-bold text-xs uppercase tracking-wider shadow-[0_0_24px_rgba(201,162,75,0.4)]"
                >
                  <Sparkles size={14} />
                  Ask AI Realty Coach
                </button>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-[#C9A24B]/20">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="text-slate-200 font-medium">
                  Overall Academy Progress ({completedModules.length} of{" "}
                  {ACADEMY_MODULES.length} Modules Complete)
                </span>
                <span className="text-[#E9D49A] font-bold">{progressPercent}%</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-[#061226] border border-[#C9A24B]/30 overflow-hidden">
                <motion.div
                  className="h-full bg-gold-metallic rounded-full"
                  initial={false}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════════
            WORKSPACE (MIST #F3F6FA + CRISP WHITE #FFFFFF CARDS)
        ════════════════════════════════════════════════════════════ */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {activeTab === "community" ? (
            <section className="rounded-xl border border-[#DCE3EC] bg-white p-6 sm:p-8 shadow-sm">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-[#DCE3EC]">
                <div>
                  <div className="inline-flex items-center gap-2 text-[#9A7A2E] text-xs font-bold uppercase tracking-[0.2em] mb-2">
                    <Users size={15} />
                    Phase 2 Rollout
                  </div>
                  <h2
                    className="text-2xl sm:text-3xl text-[#12233D]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Academy Community &amp; Wins{" "}
                    <span className="gold-shimmer-text">(Phase 2 Preview)</span>
                  </h2>
                </div>
                <div className="px-4 py-2.5 rounded-lg border border-[#DCE3EC] bg-[#F3F6FA] text-xs text-[#4A5A70] font-medium">
                  Slack &amp; Private Member Feed integration launching in Phase 2
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-3">
                {COMMUNITY_WINS.map((item) => (
                  <div
                    key={item.member}
                    className="rounded-xl border border-[#DCE3EC] bg-[#F3F6FA] p-6 flex flex-col"
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#DCE3EC] text-[#9A7A2E] text-[10px] font-bold uppercase">
                        <Trophy size={11} />
                        {item.badge}
                      </span>
                      <span className="text-[11px] text-[#4A5A70]">{item.time}</span>
                    </div>
                    <p className="text-sm text-[#12233D] leading-relaxed mb-4 flex-1">
                      &ldquo;{item.win}&rdquo;
                    </p>
                    <div className="text-xs font-semibold text-[#9A7A2E] pt-3 border-t border-[#DCE3EC]">
                      {item.member}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* LEFT SIDEBAR (MODULE NAVIGATION) */}
              <aside className="lg:col-span-4 rounded-xl border border-[#DCE3EC] bg-white p-4 space-y-2.5 shadow-sm">
                <div className="px-2 pb-2 border-b border-[#DCE3EC] flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9A7A2E]">
                    Course Modules
                  </span>
                  <span className="text-[11px] text-[#4A5A70]">
                    {ACADEMY_MODULES.length} Modules
                  </span>
                </div>

                {ACADEMY_MODULES.map((mod) => {
                  const isActive = mod.id === activeModule.id;
                  const isDone = completedModules.includes(mod.id);
                  return (
                    <button
                      key={mod.id}
                      onClick={() => {
                        setActiveModuleId(mod.id);
                        setIsPlayingAudio(false);
                      }}
                      className={[
                        "w-full text-left p-3.5 rounded-lg border transition-all duration-200 flex items-start gap-3",
                        isActive
                          ? "bg-[#0B1F3A] border-[#C9A24B] text-white shadow-[0_8px_24px_rgba(11,31,58,0.18)]"
                          : "bg-[#F3F6FA] border-[#DCE3EC] text-[#12233D] hover:border-[#C9A24B]",
                      ].join(" ")}
                    >
                      <span className="mt-0.5 flex-shrink-0">
                        {isDone ? (
                          <CheckCircle2
                            size={18}
                            className={isActive ? "text-emerald-400" : "text-emerald-600"}
                          />
                        ) : (
                          <Circle
                            size={18}
                            className={isActive ? "text-slate-400" : "text-[#4A5A70]"}
                          />
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div
                          className={[
                            "text-[10px] font-bold uppercase tracking-[0.2em]",
                            isActive ? "text-[#E9D49A]" : "text-[#9A7A2E]",
                          ].join(" ")}
                        >
                          Module 0{mod.id}
                        </div>
                        <div className="text-sm font-semibold leading-snug mt-0.5">
                          {mod.title}
                        </div>
                        <div
                          className={[
                            "flex items-center gap-3 mt-2 text-[10px]",
                            isActive ? "text-slate-300" : "text-[#4A5A70]",
                          ].join(" ")}
                        >
                          <span className="inline-flex items-center gap-1">
                            <Headphones size={11} className={isActive ? "text-[#E9D49A]" : "text-[#9A7A2E]"} />
                            Audio
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <ClipboardCheck size={11} className={isActive ? "text-[#E9D49A]" : "text-[#9A7A2E]"} />
                            Assignment
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </aside>

              {/* CENTER WORKSPACE */}
              <section className="lg:col-span-8 space-y-6">
                <div className="rounded-xl border border-[#DCE3EC] bg-white p-5 sm:p-6 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div>
                      <span className="text-[#9A7A2E] text-[10px] font-bold uppercase tracking-[0.22em]">
                        Module 0{activeModule.id} · {activeModule.subtitle}
                      </span>
                      <h2
                        className="text-2xl text-[#12233D] mt-0.5"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {activeModule.title}
                      </h2>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        onClick={() => {
                          setAudioEnabled((prev) => !prev);
                          if (audioEnabled) setIsPlayingAudio(false);
                        }}
                        className={[
                          "inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-xs font-semibold transition-all",
                          audioEnabled
                            ? "bg-gold-metallic text-[#061226] border-transparent"
                            : "bg-[#F3F6FA] border-[#DCE3EC] text-[#12233D] hover:border-[#C9A24B]",
                        ].join(" ")}
                      >
                        <Headphones size={14} />
                        {audioEnabled ? "Audio Player Active" : "Listen to Audio"}
                      </button>

                      <button
                        onClick={() => toggleModuleComplete(activeModule.id)}
                        className={[
                          "inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all",
                          isModuleCompleted
                            ? "bg-emerald-50 border border-emerald-300 text-emerald-700"
                            : "bg-[#0B1F3A] hover:bg-[#12233D] text-white",
                        ].join(" ")}
                      >
                        <CheckCircle2 size={14} />
                        {isModuleCompleted ? "Completed" : "Mark Lesson Complete"}
                      </button>
                    </div>
                  </div>

                  {/* Coursebox Audio Player Bar */}
                  <AnimatePresence>
                    {audioEnabled && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden mb-4"
                      >
                        <div className="rounded-lg border border-[#C9A24B]/40 bg-[#0B1F3A] p-4 flex flex-col sm:flex-row sm:items-center gap-4">
                          <button
                            onClick={() => setIsPlayingAudio((p) => !p)}
                            className="w-10 h-10 rounded-full bg-gold-metallic flex items-center justify-center flex-shrink-0 text-[#061226]"
                            aria-label={isPlayingAudio ? "Pause audio" : "Play audio"}
                          >
                            {isPlayingAudio ? (
                              <Pause size={16} fill="#061226" />
                            ) : (
                              <Play size={16} className="ml-0.5" fill="#061226" />
                            )}
                          </button>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between text-xs mb-1.5">
                              <span className="font-semibold text-white truncate">
                                Audio Lesson: {activeModule.title}
                              </span>
                              <span className="text-[#E9D49A]">12:40</span>
                            </div>
                            <div className="flex items-center gap-1 h-5">
                              {Array.from({ length: 28 }).map((_, idx) => (
                                <motion.span
                                  key={idx}
                                  className="flex-1 rounded-full bg-[#C9A24B]/80"
                                  animate={
                                    isPlayingAudio
                                      ? { height: ["25%", "95%", "35%", "80%"] }
                                      : { height: `${25 + ((idx * 17) % 55)}%` }
                                  }
                                  transition={
                                    isPlayingAudio
                                      ? {
                                          duration: 0.9,
                                          repeat: Infinity,
                                          repeatType: "reverse",
                                          delay: idx * 0.04,
                                        }
                                      : undefined
                                  }
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* 16:9 Lesson Video Player */}
                  <div className="relative aspect-video w-full rounded-lg border border-[#C9A24B]/35 bg-gradient-to-br from-[#0B1F3A] via-[#061226] to-[#061226] flex flex-col items-center justify-center p-6 text-center overflow-hidden">
                    <div className="relative z-10 flex flex-col items-center gap-3">
                      <span className="w-16 h-16 rounded-full bg-gold-metallic flex items-center justify-center shadow-[0_0_32px_rgba(201,162,75,0.4)]">
                        <Play size={22} className="text-[#061226] ml-1" fill="#061226" />
                      </span>
                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E9D49A]">
                        HD Video Lesson · Module 0{activeModule.id}
                      </p>
                      <p className="text-sm text-slate-200 max-w-md">
                        {activeModule.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Module 5 Strict Educational Rule: Technology Used by the Academy (ZERO external pricing) */}
                {activeModule.hidePricing && (
                  <div className="rounded-xl border border-[#C9A24B] bg-[#0B1F3A] p-6 text-white shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <div>
                        <p className="text-[#E9D49A] text-[10px] font-bold uppercase tracking-[0.22em]">
                          Academy Tech Curriculum
                        </p>
                        <h3
                          className="text-xl text-white"
                          style={{ fontFamily: "var(--font-display)" }}
                        >
                          Technology Used by the Academy
                        </h3>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-white/10 border border-[#C9A24B]/40 text-[#E9D49A] text-[11px] font-semibold">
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
                              "p-3 rounded-lg border text-left flex items-center gap-2.5 transition-all",
                              isSelected
                                ? "bg-[#061226] border-[#C9A24B] text-white"
                                : "bg-white/5 border-[#C9A24B]/25 text-slate-200 hover:border-[#C9A24B]/60",
                            ].join(" ")}
                          >
                            <Icon size={16} className="text-[#E9D49A] flex-shrink-0" />
                            <span className="text-xs font-semibold">{demo.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="rounded-lg border border-[#C9A24B]/25 bg-[#061226]/80 p-4">
                      <p className="text-sm font-bold text-white mb-1">
                        {activeTechDemo.title}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {activeTechDemo.summary}
                      </p>
                    </div>
                  </div>
                )}

                {/* Action Rubric Card */}
                <div className="rounded-xl border border-[#DCE3EC] bg-white p-6 shadow-sm">
                  <div className="flex items-center gap-2 text-[#9A7A2E] text-xs font-bold uppercase tracking-[0.2em] mb-2">
                    <ClipboardCheck size={15} />
                    Action Rubric &amp; Checklist
                  </div>
                  <h3
                    className="text-lg sm:text-xl text-[#12233D] mb-4"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {activeRubric.title}
                  </h3>
                  <ul className="space-y-2.5">
                    {activeRubric.criteria.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#12233D] bg-[#F3F6FA] border border-[#DCE3EC] rounded-lg px-4 py-3"
                      >
                        <CheckCircle2
                          size={16}
                          className="text-[#C9A24B] flex-shrink-0 mt-0.5"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Assignment Upload Box */}
                <div className="rounded-xl border border-[#DCE3EC] bg-white p-6 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <div>
                      <p className="text-[#9A7A2E] text-[10px] font-bold uppercase tracking-[0.22em]">
                        Module 0{activeModule.id} Homework
                      </p>
                      <h3
                        className="text-lg text-[#12233D]"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        Assignment Submission
                      </h3>
                    </div>
                    {uploadedFiles[activeModule.id] && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-700 text-xs font-bold">
                        <CheckCircle2 size={13} />
                        Submitted
                      </span>
                    )}
                  </div>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileUpload}
                    className="hidden"
                  />

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full rounded-lg border-2 border-dashed border-[#C9A24B]/50 hover:border-[#C9A24B] bg-[#F3F6FA] p-6 text-center transition-colors flex flex-col items-center gap-2"
                  >
                    <Upload size={24} className="text-[#9A7A2E]" />
                    <span className="text-sm font-semibold text-[#12233D]">
                      {uploadedFiles[activeModule.id]
                        ? "Replace Uploaded Assignment"
                        : "Upload Completed Assignment (PDF / DOCX)"}
                    </span>
                    <span className="text-xs text-[#4A5A70]">
                      Click to browse your computer
                    </span>
                  </button>

                  {uploadedFiles[activeModule.id] && (
                    <div className="mt-3 flex items-center gap-2.5 px-4 py-2.5 rounded-lg bg-[#F3F6FA] border border-[#DCE3EC] text-xs text-[#12233D]">
                      <FileText size={15} className="text-[#9A7A2E]" />
                      <span className="font-medium truncate">
                        {uploadedFiles[activeModule.id]}
                      </span>
                    </div>
                  )}
                </div>
              </section>
            </div>
          )}
        </div>
      </main>

      {/* AI REALTY COACH SLIDE-OVER CHAT DRAWER */}
      <AnimatePresence>
        {isCoachOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCoachOpen(false)}
              className="fixed inset-0 z-[95] bg-black/70 backdrop-blur-sm"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              aria-label="AI Realty Coach Chat"
              className="fixed top-0 right-0 bottom-0 z-[100] w-full max-w-md bg-[#061226] border-l border-[#C9A24B]/40 shadow-2xl flex flex-col"
            >
              <div className="p-5 border-b border-[#C9A24B]/25 flex items-center justify-between bg-[#0B1F3A]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold-metallic flex items-center justify-center text-[#061226]">
                    <Bot size={20} />
                  </div>
                  <div>
                    <h3
                      className="text-base text-white"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      AI Realty Coach
                    </h3>
                    <p className="text-[11px] text-[#E9D49A]">
                      Monique Carter&apos;s Executive Methodology
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsCoachOpen(false)}
                  aria-label="Close AI Realty Coach"
                  className="p-1.5 text-slate-300 hover:text-white transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-3.5 border-b border-[#C9A24B]/15 bg-[#061226] flex flex-wrap gap-2">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => sendChatMessage(prompt)}
                    className="px-3 py-1.5 rounded-full bg-white/5 border border-[#C9A24B]/35 hover:border-[#E9D49A] text-[11px] text-[#E9D49A] transition-colors"
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={[
                      "flex",
                      msg.sender === "student" ? "justify-end" : "justify-start",
                    ].join(" ")}
                  >
                    <div
                      className={[
                        "max-w-[85%] rounded-xl px-4 py-3 text-sm leading-relaxed",
                        msg.sender === "student"
                          ? "bg-[#b91c1c] text-white"
                          : "bg-[#0B1F3A] border border-[#C9A24B]/30 text-slate-100",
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
                className="p-4 border-t border-[#C9A24B]/25 bg-[#0B1F3A] flex items-center gap-2"
              >
                <div className="relative flex-1">
                  <MessageSquare
                    size={15}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Ask Monique's AI Coach..."
                    className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-[#061226] border border-[#C9A24B]/30 focus:border-[#E9D49A] focus:outline-none text-sm text-white placeholder-slate-400"
                  />
                </div>
                <button
                  type="submit"
                  aria-label="Send message"
                  className="p-2.5 rounded-lg bg-gold-metallic text-[#061226] hover:opacity-90 transition-opacity"
                >
                  <Send size={16} />
                </button>
              </form>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <Footer />
    </>
  );
}

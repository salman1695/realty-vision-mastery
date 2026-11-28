"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Users,
  ClipboardCheck,
  Award,
  CheckCircle2,
  Clock,
  X,
  TrendingUp,
  FileText,
} from "lucide-react";
import PortalShell, { type PortalNavItem } from "@/components/portal/PortalShell";

interface SubmissionItem {
  id: string;
  studentName: string;
  chapterTitle: string;
  fileName: string;
  submittedAt: string;
  status: "Pending Review" | "Graded";
  score?: string;
  feedback?: string;
}

const COACH_NAV: PortalNavItem[] = [
  { id: "overview", label: "Coach Overview", icon: LayoutDashboard },
  { id: "roster", label: "Student Roster", icon: Users },
  { id: "grading", label: "Assignment Grading", icon: ClipboardCheck },
  { id: "rubrics", label: "Rubrics & Feedback", icon: Award },
];

const STUDENT_ROSTER = [
  {
    name: "Alex Rivera",
    email: "alex.rivera@realtyvision.academy",
    progress: 71,
    currentChapter: "Chapter 5 · Lead Generation Systems",
    lastActive: "Today",
  },
  {
    name: "Elena Rostova",
    email: "elena@premierhomes.com",
    progress: 100,
    currentChapter: "Completed All 7 Chapters",
    lastActive: "2 hours ago",
  },
  {
    name: "Marcus Thorne",
    email: "mthorne@luxurylistings.io",
    progress: 43,
    currentChapter: "Chapter 3 · Market Position & Brand",
    lastActive: "Yesterday",
  },
  {
    name: "Danielle Brooks",
    email: "danielle@brooksrealty.com",
    progress: 86,
    currentChapter: "Chapter 6 · Conversion Engine",
    lastActive: "3 hours ago",
  },
];

const INITIAL_SUBMISSIONS: SubmissionItem[] = [
  {
    id: "sub-1",
    studentName: "Alex Rivera",
    chapterTitle: "Chapter 3 · Market Position & Brand Messaging",
    fileName: "Alex_Rivera_Brand_Positioning_Rubric.pdf",
    submittedAt: "2 hours ago",
    status: "Pending Review",
  },
  {
    id: "sub-2",
    studentName: "Marcus Thorne",
    chapterTitle: "Chapter 2 · Business Vision & Profit Model",
    fileName: "Thorne_90Day_GCI_Profit_Model.docx",
    submittedAt: "Yesterday",
    status: "Pending Review",
  },
  {
    id: "sub-3",
    studentName: "Danielle Brooks",
    chapterTitle: "Chapter 5 · Pipeline Economics Worksheet",
    fileName: "Brooks_SOI_Pipeline_Audit.pdf",
    submittedAt: "2 days ago",
    status: "Graded",
    score: "Executive Standard (96/100)",
    feedback: "Strong SOI segmentation and clear weekly appointment targets.",
  },
];

export default function CoachDashboardPage() {
  const [activeNav, setActiveNav] = useState("overview");
  const [darkWorkspace, setDarkWorkspace] = useState(false);
  const [submissions, setSubmissions] = useState<SubmissionItem[]>(INITIAL_SUBMISSIONS);
  const [gradingItem, setGradingItem] = useState<SubmissionItem | null>(null);
  const [rubricTier, setRubricTier] = useState("Executive Standard (95/100)");
  const [feedbackNote, setFeedbackNote] = useState("");

  const handleSaveGrade = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gradingItem) return;
    setSubmissions((prev) =>
      prev.map((item) =>
        item.id === gradingItem.id
          ? {
              ...item,
              status: "Graded",
              score: rubricTier,
              feedback:
                feedbackNote.trim() ||
                "Approved — strong alignment with Academy standards.",
            }
          : item
      )
    );
    setGradingItem(null);
    setFeedbackNote("");
  };

  const pendingCount = submissions.filter((s) => s.status === "Pending Review").length;

  const cardCls = darkWorkspace
    ? "bg-[#0B1424] border-white/10 text-white"
    : "bg-white border-slate-200 text-slate-900";
  const subCardCls = darkWorkspace
    ? "bg-white/5 border-white/10 text-slate-200"
    : "bg-slate-50 border-slate-200 text-slate-900";
  const mutedCls = darkWorkspace ? "text-slate-300" : "text-slate-500";
  const headingCls = darkWorkspace ? "text-white" : "text-slate-900";
  const accentCls = darkWorkspace ? "text-[#E9D49A]" : "text-[#9A7A2E]";

  return (
    <PortalShell
      portalTitle="Coach & Facilitator Portal"
      roleLabel="Coach"
      guardTitle="Coach Access Required"
      guardMessage="Please sign in as Coach (Monique Carter) to review student progress and grade assignment submissions."
      navItems={COACH_NAV}
      activeNavId={activeNav}
      onSelectNav={setActiveNav}
      darkWorkspace={darkWorkspace}
      onToggleDark={() => setDarkWorkspace((d) => !d)}
    >
      <div className="w-full max-w-none space-y-6">
        {(activeNav === "overview" || activeNav === "grading") && (
          <>
            {activeNav === "overview" && (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: "Active Students", value: "48", icon: Users },
                  { label: "Pending Reviews", value: String(pendingCount), icon: Clock },
                  { label: "Avg Cohort Progress", value: "75%", icon: TrendingUp },
                  { label: "Certificates Issued", value: "19", icon: Award },
                ].map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div key={stat.label} className={`rounded-2xl border p-5 shadow-sm ${cardCls}`}>
                      <div className="flex items-center justify-between mb-2">
                        <span className={`text-xs font-bold uppercase tracking-wider ${mutedCls}`}>
                          {stat.label}
                        </span>
                        <Icon size={16} className={accentCls} />
                      </div>
                      <div
                        className={`text-3xl ${headingCls}`}
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {stat.value}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <section className={`rounded-2xl border shadow-sm overflow-hidden ${cardCls}`}>
              <div className={`px-6 py-5 border-b flex items-center justify-between ${darkWorkspace ? "border-white/10" : "border-slate-200"}`}>
                <div>
                  <p className={`text-[10px] font-bold uppercase tracking-[0.22em] ${accentCls}`}>
                    Facilitator Queue
                  </p>
                  <h2
                    className={`text-xl sm:text-2xl ${headingCls}`}
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Assignment Submissions
                  </h2>
                </div>
                <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold">
                  {pendingCount} Pending
                </span>
              </div>

              <div className={`divide-y ${darkWorkspace ? "divide-white/10" : "divide-slate-200"}`}>
                {submissions.map((sub) => (
                  <div
                    key={sub.id}
                    className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`font-bold text-sm ${headingCls}`}>
                          {sub.studentName}
                        </span>
                        <span
                          className={[
                            "px-2.5 py-0.5 rounded-full text-[11px] font-bold",
                            sub.status === "Graded"
                              ? "bg-emerald-50 border border-emerald-200 text-emerald-700"
                              : "bg-amber-50 border border-amber-200 text-amber-800",
                          ].join(" ")}
                        >
                          {sub.status}
                        </span>
                      </div>
                      <p className={`text-xs font-semibold ${accentCls}`}>{sub.chapterTitle}</p>
                      <div className={`flex items-center gap-2 text-xs ${mutedCls}`}>
                        <FileText size={13} />
                        <span>{sub.fileName}</span>
                        <span>· {sub.submittedAt}</span>
                      </div>
                      {sub.feedback && (
                        <p className={`text-xs rounded-lg border px-3 py-2 mt-2 ${subCardCls}`}>
                          <strong>{sub.score}:</strong> {sub.feedback}
                        </p>
                      )}
                    </div>

                    <button
                      onClick={() => {
                        setGradingItem(sub);
                        setFeedbackNote(sub.feedback ?? "");
                      }}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B1F3A] hover:bg-[#12233D] text-[#E9D49A] text-xs font-bold uppercase tracking-wider transition-colors self-start md:self-center flex-shrink-0"
                    >
                      <ClipboardCheck size={14} />
                      {sub.status === "Graded" ? "Update Grade" : "Review & Grade"}
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {(activeNav === "overview" || activeNav === "roster") && (
          <section className={`rounded-2xl border shadow-sm overflow-hidden ${cardCls}`}>
            <div className={`px-6 py-5 border-b ${darkWorkspace ? "border-white/10" : "border-slate-200"}`}>
              <p className={`text-[10px] font-bold uppercase tracking-[0.22em] ${accentCls}`}>
                Cohort Overview
              </p>
              <h2
                className={`text-xl sm:text-2xl ${headingCls}`}
                style={{ fontFamily: "var(--font-display)" }}
              >
                Student Roster Progress
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#0B1F3A] text-white text-xs uppercase tracking-wider">
                    <th className="py-3.5 px-6">Student</th>
                    <th className="py-3.5 px-6">Current Chapter</th>
                    <th className="py-3.5 px-6">Completion</th>
                    <th className="py-3.5 px-6">Last Active</th>
                  </tr>
                </thead>
                <tbody className={`divide-y ${darkWorkspace ? "divide-white/10" : "divide-slate-200"}`}>
                  {STUDENT_ROSTER.map((st) => (
                    <tr key={st.email}>
                      <td className="py-4 px-6">
                        <div className={`font-semibold ${headingCls}`}>{st.name}</div>
                        <div className={`text-xs ${mutedCls}`}>{st.email}</div>
                      </td>
                      <td className="py-4 px-6 text-xs font-medium">{st.currentChapter}</td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2.5">
                          <div className="w-24 h-2 rounded-full bg-slate-200 overflow-hidden">
                            <div
                              className="h-full bg-gold-metallic rounded-full"
                              style={{ width: `${st.progress}%` }}
                            />
                          </div>
                          <span className={`text-xs font-bold ${accentCls}`}>
                            {st.progress}%
                          </span>
                        </div>
                      </td>
                      <td className={`py-4 px-6 text-xs ${mutedCls}`}>{st.lastActive}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {activeNav === "rubrics" && (
          <section className={`rounded-2xl border p-6 shadow-sm space-y-4 ${cardCls}`}>
            <h2
              className={`text-xl sm:text-2xl ${headingCls}`}
              style={{ fontFamily: "var(--font-display)" }}
            >
              Published Feedback &amp; Grading Rubrics
            </h2>
            <div className="space-y-3">
              {submissions
                .filter((s) => s.status === "Graded")
                .map((s) => (
                  <div key={s.id} className={`rounded-xl border p-4 ${subCardCls}`}>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-bold text-sm">{s.studentName}</span>
                      <span className={`text-xs font-bold ${accentCls}`}>{s.score}</span>
                    </div>
                    <p className={`text-xs mb-1 ${mutedCls}`}>{s.chapterTitle}</p>
                    <p className="text-sm">{s.feedback}</p>
                  </div>
                ))}
            </div>
          </section>
        )}
      </div>

      {/* Rubric Grading Modal */}
      <AnimatePresence>
        {gradingItem && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setGradingItem(null)}
              className="fixed inset-0 z-[95] bg-black/75 backdrop-blur-sm"
            />
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 pointer-events-none">
              <motion.form
                onSubmit={handleSaveGrade}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                className="relative w-full max-w-lg rounded-2xl bg-[#061226] border border-[#C9A24B]/50 p-6 text-white pointer-events-auto shadow-2xl space-y-4"
              >
                <button
                  type="button"
                  onClick={() => setGradingItem(null)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-white"
                  aria-label="Close grading modal"
                >
                  <X size={18} />
                </button>

                <div>
                  <p className="text-[#E9D49A] text-[10px] font-bold uppercase tracking-[0.2em]">
                    Rubric Evaluation
                  </p>
                  <h3
                    className="text-xl text-white mt-0.5"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {gradingItem.studentName}
                  </h3>
                  <p className="text-xs text-slate-300 mt-1">{gradingItem.fileName}</p>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    Rubric Tier
                  </label>
                  <select
                    value={rubricTier}
                    onChange={(e) => setRubricTier(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B1F3A] border border-[#C9A24B]/35 text-sm text-white focus:border-[#E9D49A] focus:outline-none"
                  >
                    <option value="Executive Standard (95/100)">
                      Executive Standard (95/100)
                    </option>
                    <option value="Proficient (88/100)">Proficient (88/100)</option>
                    <option value="Developing — Needs Revision">
                      Developing — Needs Revision
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    Coach Feedback Notes
                  </label>
                  <textarea
                    rows={3}
                    value={feedbackNote}
                    onChange={(e) => setFeedbackNote(e.target.value)}
                    placeholder="Share actionable feedback for the student..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B1F3A] border border-[#C9A24B]/35 text-sm text-white placeholder-slate-400 focus:border-[#E9D49A] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl btn-gold-shimmer font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <CheckCircle2 size={15} />
                  Save Grade &amp; Publish Feedback
                </button>
              </motion.form>
            </div>
          </>
        )}
      </AnimatePresence>
    </PortalShell>
  );
}

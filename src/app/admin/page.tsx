"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  Building2,
  Settings,
  ToggleLeft,
  ToggleRight,
  DollarSign,
  Rocket,
  Plus,
  X,
  CheckCircle2,
  Globe,
  Webhook,
  CreditCard,
  ExternalLink,
} from "lucide-react";
import Link from "next/link";
import { ACADEMY_MODULES, COURSES, siteConfig } from "@/config/siteData";
import PortalShell, { type PortalNavItem } from "@/components/portal/PortalShell";

const ADMIN_NAV: PortalNavItem[] = [
  { id: "overview", label: "Executive Overview", icon: LayoutDashboard },
  { id: "leads", label: "Waitlist & Leads", icon: Users },
  { id: "courses", label: "Courses & Pricing", icon: BookOpen },
  { id: "seats", label: "Brokerage Seats", icon: Building2 },
  { id: "settings", label: "Launch Settings", icon: Settings },
];

const WAITLIST_LEADS = [
  {
    name: "Jordan Vance",
    email: "jordan@vancerealty.com",
    interest: "Full Academy Access",
    source: "Hero CTA",
    date: "Nov 28, 2026",
  },
  {
    name: "Sophia Patel",
    email: "spatel@crestlinebrokers.com",
    interest: "Brokerage Bulk Licensing",
    source: "/courses #coaching",
    date: "Nov 27, 2026",
  },
  {
    name: "Devon Brooks",
    email: "devon@brooksgroup.io",
    interest: "Technology & AI Stack",
    source: "/technology",
    date: "Nov 26, 2026",
  },
];

interface BrokerageAccount {
  id: string;
  brokerage: string;
  seatsPurchased: number;
  activeSeats: number;
  primaryContact: string;
  contactEmail: string;
  status: "Active" | "Onboarding";
}

const INITIAL_BROKERAGES: BrokerageAccount[] = [
  {
    id: "brk-1",
    brokerage: "Carter Premier Group",
    seatsPurchased: 50,
    activeSeats: 44,
    primaryContact: "Monique Carter",
    contactEmail: "monique@carterpremier.com",
    status: "Active",
  },
  {
    id: "brk-2",
    brokerage: "Crestline Luxury Realty",
    seatsPurchased: 25,
    activeSeats: 19,
    primaryContact: "Sophia Patel",
    contactEmail: "spatel@crestlinebrokers.com",
    status: "Active",
  },
  {
    id: "brk-3",
    brokerage: "Metro Vision Partners",
    seatsPurchased: 15,
    activeSeats: 12,
    primaryContact: "Marcus Vance",
    contactEmail: "mvance@metrovision.io",
    status: "Active",
  },
];

export default function AdminDashboardPage() {
  const [activeNav, setActiveNav] = useState("overview");
  const [darkWorkspace, setDarkWorkspace] = useState(false);
  const [launchModePreview, setLaunchModePreview] = useState<"waitlist" | "checkout">(
    siteConfig.launchMode
  );
  const [showPricingPreview, setShowPricingPreview] = useState<boolean>(
    siteConfig.showPricing
  );

  const [brokerages, setBrokerages] = useState<BrokerageAccount[]>(INITIAL_BROKERAGES);
  const [allocateModalOpen, setAllocateModalOpen] = useState(false);
  const [selectedBrokerageId, setSelectedBrokerageId] = useState(INITIAL_BROKERAGES[0].id);
  const [seatsToAdd, setSeatsToAdd] = useState(10);

  const handleAllocateSeats = (e: React.FormEvent) => {
    e.preventDefault();
    if (seatsToAdd <= 0) return;
    setBrokerages((prev) =>
      prev.map((b) =>
        b.id === selectedBrokerageId
          ? { ...b, seatsPurchased: b.seatsPurchased + seatsToAdd }
          : b
      )
    );
    setAllocateModalOpen(false);
  };

  const cardCls = darkWorkspace
    ? "bg-[#0B1424] border-white/10 text-white"
    : "bg-white border-slate-200 text-slate-900";
  const subCardCls = darkWorkspace
    ? "bg-white/5 border-white/10 text-slate-200"
    : "bg-slate-50 border-slate-200 text-slate-900";
  const mutedCls = darkWorkspace ? "text-slate-300" : "text-slate-500";
  const headingCls = darkWorkspace ? "text-white" : "text-slate-900";
  const accentCls = darkWorkspace ? "text-[#E9D49A]" : "text-[#9A7A2E]";

  const catalogRows = [
    ...ACADEMY_MODULES.map((m) => ({
      id: `ch-${m.id}`,
      title: `Chapter ${m.id}: ${m.title}`,
      type: "Academy Chapter",
      metric: `${m.subLessons.length} Lessons`,
      price: m.hidePricing
        ? "Educational (Included)"
        : `$${siteConfig.academyPrice.toLocaleString()} Bundle`,
      status: "Published" as const,
      href: "/academy",
    })),
    ...COURSES.map((c) => ({
      id: c.id,
      title: c.title,
      type: "Individual Course",
      metric: c.duration,
      price: `$${c.price ?? siteConfig.singleCoursePrice}`,
      status: "Published" as const,
      href: "/courses",
    })),
  ];

  return (
    <PortalShell
      portalTitle="Executive Admin Control Panel"
      roleLabel="Admin"
      guardTitle="Admin Access Required"
      guardMessage="Please sign in as Admin (Platform Director) to manage enrollments, brokerage seats, and launch mode settings."
      navItems={ADMIN_NAV}
      activeNavId={activeNav}
      onSelectNav={setActiveNav}
      darkWorkspace={darkWorkspace}
      onToggleDark={() => setDarkWorkspace((d) => !d)}
    >
      <div className="w-full max-w-none space-y-6">
        {/* ── OVERVIEW KPIs ── */}
        {activeNav === "overview" && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { label: "Total Enrollments & Seats", value: "142", icon: Users },
              { label: "Brokerage Partners", value: String(brokerages.length), icon: Building2 },
              {
                label: "Active Curriculum Chapters",
                value: String(ACADEMY_MODULES.length),
                icon: BookOpen,
              },
            ].map((kpi) => {
              const Icon = kpi.icon;
              return (
                <div key={kpi.label} className={`rounded-2xl border p-5 shadow-sm ${cardCls}`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-xs font-bold uppercase tracking-wider ${mutedCls}`}>
                      {kpi.label}
                    </span>
                    <Icon size={16} className={accentCls} />
                  </div>
                  <div
                    className={`text-3xl ${headingCls}`}
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {kpi.value}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ── LAUNCH SETTINGS (2-Column Full Width) ── */}
        {(activeNav === "overview" || activeNav === "settings") && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left: Launch Mode & Pricing Toggles */}
            <section className={`rounded-2xl border p-6 shadow-sm space-y-5 ${cardCls}`}>
              <div>
                <p className={`text-[10px] font-bold uppercase tracking-[0.22em] mb-1 ${accentCls}`}>
                  Site Configuration Preview
                </p>
                <h2
                  className={`text-xl sm:text-2xl ${headingCls}`}
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Launch Mode &amp; Pricing Controls
                </h2>
                <p className={`text-xs mt-1 ${mutedCls}`}>
                  Live UI preview toggles mirroring{" "}
                  <code className={accentCls}>src/config/siteData.ts</code>
                </p>
              </div>

              <div className="space-y-3">
                <button
                  onClick={() =>
                    setLaunchModePreview((m) =>
                      m === "waitlist" ? "checkout" : "waitlist"
                    )
                  }
                  className={`w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl border hover:border-[#C9A24B] transition-colors ${subCardCls}`}
                >
                  <div className="flex items-center gap-3">
                    <Rocket size={17} className={accentCls} />
                    <div className="text-left">
                      <div className={`text-[10px] uppercase tracking-wider ${mutedCls}`}>
                        launchMode
                      </div>
                      <div className={`text-xs font-bold uppercase ${headingCls}`}>
                        {launchModePreview}
                      </div>
                    </div>
                  </div>
                  {launchModePreview === "checkout" ? (
                    <ToggleRight size={24} className="text-[#C9A24B]" />
                  ) : (
                    <ToggleLeft size={24} className={mutedCls} />
                  )}
                </button>

                <button
                  onClick={() => setShowPricingPreview((p) => !p)}
                  className={`w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl border hover:border-[#C9A24B] transition-colors ${subCardCls}`}
                >
                  <div className="flex items-center gap-3">
                    <DollarSign size={17} className={accentCls} />
                    <div className="text-left">
                      <div className={`text-[10px] uppercase tracking-wider ${mutedCls}`}>
                        showPricing
                      </div>
                      <div className={`text-xs font-bold uppercase ${headingCls}`}>
                        {showPricingPreview ? "Visible (\$1,497 / \$97)" : "Hidden (Waitlist)"}
                      </div>
                    </div>
                  </div>
                  {showPricingPreview ? (
                    <ToggleRight size={24} className="text-[#C9A24B]" />
                  ) : (
                    <ToggleLeft size={24} className={mutedCls} />
                  )}
                </button>
              </div>
            </section>

            {/* Right: Integration Readiness Cards */}
            <section className={`rounded-2xl border p-6 shadow-sm space-y-4 ${cardCls}`}>
              <div>
                <p className={`text-[10px] font-bold uppercase tracking-[0.22em] mb-1 ${accentCls}`}>
                  Infrastructure &amp; Webhooks
                </p>
                <h2
                  className={`text-xl sm:text-2xl ${headingCls}`}
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Integration Readiness
                </h2>
              </div>

              <div className="space-y-3">
                {[
                  {
                    icon: Webhook,
                    name: "GoHighLevel Webhook URL",
                    detail: "NEXT_PUBLIC_GHL_WEBHOOK_URL (Waitlist & Lead Capture)",
                    status: "Ready for Production Env",
                  },
                  {
                    icon: CreditCard,
                    name: "Stripe Checkout Integration",
                    detail: "Academy (\$1,497) & Individual Courses (\$97)",
                    status: "Phase 2 Standby",
                  },
                  {
                    icon: Globe,
                    name: "Custom Domain & SSL",
                    detail: "academy.realtyvisionmastery.com",
                    status: "DNS Pending",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.name}
                      className={`rounded-xl border p-4 flex items-center justify-between gap-4 ${subCardCls}`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-lg bg-[#0B1F3A] flex items-center justify-center flex-shrink-0">
                          <Icon size={16} className="text-[#E9D49A]" />
                        </div>
                        <div className="min-w-0">
                          <div className={`text-sm font-bold truncate ${headingCls}`}>
                            {item.name}
                          </div>
                          <div className={`text-xs truncate ${mutedCls}`}>{item.detail}</div>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold flex-shrink-0">
                        {item.status}
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* ── WAITLIST & LEADS TABLE ── */}
        {(activeNav === "overview" || activeNav === "leads") && (
          <section className={`rounded-2xl border shadow-sm overflow-hidden ${cardCls}`}>
            <div className={`px-6 py-5 border-b ${darkWorkspace ? "border-white/10" : "border-slate-200"}`}>
              <p className={`text-[10px] font-bold uppercase tracking-[0.22em] ${accentCls}`}>
                Pre-Launch Funnel
              </p>
              <h2
                className={`text-xl sm:text-2xl ${headingCls}`}
                style={{ fontFamily: "var(--font-display)" }}
              >
                Total Enrollments &amp; Waitlist Leads
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#0B1F3A] text-white text-xs uppercase tracking-wider">
                    <th className="py-3.5 px-6">Lead</th>
                    <th className="py-3.5 px-6">Primary Interest</th>
                    <th className="py-3.5 px-6">Source</th>
                    <th className="py-3.5 px-6">Date</th>
                  </tr>
                </thead>
                <tbody className={`divide-y ${darkWorkspace ? "divide-white/10" : "divide-slate-200"}`}>
                  {WAITLIST_LEADS.map((lead) => (
                    <tr key={lead.email}>
                      <td className="py-4 px-6">
                        <div className={`font-semibold ${headingCls}`}>{lead.name}</div>
                        <div className={`text-xs ${mutedCls}`}>{lead.email}</div>
                      </td>
                      <td className={`py-4 px-6 text-xs font-semibold ${accentCls}`}>
                        {lead.interest}
                      </td>
                      <td className={`py-4 px-6 text-xs ${mutedCls}`}>{lead.source}</td>
                      <td className={`py-4 px-6 text-xs ${mutedCls}`}>{lead.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* ── COURSES & PRICING FULL-WIDTH TABLE ── */}
        {(activeNav === "overview" || activeNav === "courses") && (
          <section className={`rounded-2xl border shadow-sm overflow-hidden ${cardCls}`}>
            <div className={`px-6 py-5 border-b flex flex-wrap items-center justify-between gap-3 ${darkWorkspace ? "border-white/10" : "border-slate-200"}`}>
              <div>
                <p className={`text-[10px] font-bold uppercase tracking-[0.22em] ${accentCls}`}>
                  Catalog &amp; Revenue Structure
                </p>
                <h2
                  className={`text-xl sm:text-2xl ${headingCls}`}
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Courses &amp; Pricing ({ACADEMY_MODULES.length} Chapters · {COURSES.length} Courses)
                </h2>
              </div>
              <span className={`text-xs font-semibold ${mutedCls}`}>
                Working Estimates: Academy \$1,497 · Single Course \$97
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#0B1F3A] text-white text-xs uppercase tracking-wider">
                    <th className="py-3.5 px-6">Title</th>
                    <th className="py-3.5 px-6">Type</th>
                    <th className="py-3.5 px-6">Lessons / Duration</th>
                    <th className="py-3.5 px-6">Price</th>
                    <th className="py-3.5 px-6">Status</th>
                    <th className="py-3.5 px-6 text-right">Quick Action</th>
                  </tr>
                </thead>
                <tbody className={`divide-y ${darkWorkspace ? "divide-white/10" : "divide-slate-200"}`}>
                  {catalogRows.map((row) => (
                    <tr key={row.id}>
                      <td className={`py-4 px-6 font-semibold ${headingCls}`}>{row.title}</td>
                      <td className={`py-4 px-6 text-xs ${mutedCls}`}>{row.type}</td>
                      <td className={`py-4 px-6 text-xs font-medium ${headingCls}`}>
                        {row.metric}
                      </td>
                      <td className={`py-4 px-6 text-xs font-bold ${accentCls}`}>
                        {row.price}
                      </td>
                      <td className="py-4 px-6">
                        <span className="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold">
                          {row.status}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <Link
                          href={row.href}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#C9A24B]/40 text-xs font-semibold hover:bg-[#C9A24B]/10 transition-colors"
                        >
                          Preview
                          <ExternalLink size={12} />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* ── BROKERAGE SEATS FULL-WIDTH TABLE ── */}
        {(activeNav === "overview" || activeNav === "seats") && (
          <section className={`rounded-2xl border shadow-sm overflow-hidden ${cardCls}`}>
            <div className={`px-6 py-5 border-b flex flex-wrap items-center justify-between gap-4 ${darkWorkspace ? "border-white/10" : "border-slate-200"}`}>
              <div>
                <p className={`text-[10px] font-bold uppercase tracking-[0.22em] ${accentCls}`}>
                  Enterprise Licensing
                </p>
                <h2
                  className={`text-xl sm:text-2xl ${headingCls}`}
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Brokerage Bulk-Seat Accounts
                </h2>
              </div>

              <button
                onClick={() => setAllocateModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl btn-gold-shimmer text-xs font-bold uppercase tracking-wider"
              >
                <Plus size={14} />
                Allocate Seats
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#0B1F3A] text-white text-xs uppercase tracking-wider">
                    <th className="py-3.5 px-6">Brokerage Name</th>
                    <th className="py-3.5 px-6">Seats Used / Total</th>
                    <th className="py-3.5 px-6">Primary Contact</th>
                    <th className="py-3.5 px-6">Status</th>
                  </tr>
                </thead>
                <tbody className={`divide-y ${darkWorkspace ? "divide-white/10" : "divide-slate-200"}`}>
                  {brokerages.map((b) => {
                    const pct = Math.round((b.activeSeats / b.seatsPurchased) * 100);
                    return (
                      <tr key={b.id}>
                        <td className={`py-4 px-6 font-semibold ${headingCls}`}>
                          {b.brokerage}
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3">
                            <div className="w-28 h-2 rounded-full bg-slate-200 overflow-hidden">
                              <div
                                className="h-full bg-gold-metallic rounded-full"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                            <span className={`text-xs font-bold ${accentCls}`}>
                              {b.activeSeats} / {b.seatsPurchased}
                            </span>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <div className={`text-xs font-semibold ${headingCls}`}>
                            {b.primaryContact}
                          </div>
                          <div className={`text-xs ${mutedCls}`}>{b.contactEmail}</div>
                        </td>
                        <td className="py-4 px-6">
                          <span className="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold">
                            {b.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>

      {/* ── + Allocate Seats Modal ── */}
      <AnimatePresence>
        {allocateModalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setAllocateModalOpen(false)}
              className="fixed inset-0 z-[95] bg-black/75 backdrop-blur-sm"
            />
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 pointer-events-none">
              <motion.form
                onSubmit={handleAllocateSeats}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                className="relative w-full max-w-md rounded-2xl bg-[#061226] border border-[#C9A24B]/50 p-6 text-white pointer-events-auto shadow-2xl space-y-4"
              >
                <button
                  type="button"
                  onClick={() => setAllocateModalOpen(false)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-white"
                  aria-label="Close seat allocation modal"
                >
                  <X size={18} />
                </button>

                <div>
                  <p className="text-[#E9D49A] text-[10px] font-bold uppercase tracking-[0.2em]">
                    Enterprise Provisioning
                  </p>
                  <h3
                    className="text-xl text-white mt-0.5"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Allocate Brokerage Seats
                  </h3>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    Brokerage Account
                  </label>
                  <select
                    value={selectedBrokerageId}
                    onChange={(e) => setSelectedBrokerageId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B1F3A] border border-[#C9A24B]/35 text-sm text-white focus:border-[#E9D49A] focus:outline-none"
                  >
                    {brokerages.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.brokerage} ({b.seatsPurchased} seats)
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    Additional Seats to Add
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={500}
                    value={seatsToAdd}
                    onChange={(e) => setSeatsToAdd(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B1F3A] border border-[#C9A24B]/35 text-sm text-white focus:border-[#E9D49A] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl btn-gold-shimmer font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <CheckCircle2 size={15} />
                  Confirm Seat Allocation
                </button>
              </motion.form>
            </div>
          </>
        )}
      </AnimatePresence>
    </PortalShell>
  );
}

"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Sun, Moon, LogOut, Lock, ChevronRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import LuxuryBackdrop from "@/components/ui/LuxuryBackdrop";

export interface PortalNavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

interface PortalShellProps {
  portalTitle: string;
  roleLabel: string;
  guardTitle: string;
  guardMessage: string;
  navItems: PortalNavItem[];
  activeNavId: string;
  onSelectNav: (id: string) => void;
  darkWorkspace: boolean;
  onToggleDark: () => void;
  progressPercent?: number;
  sidebarFooter?: ReactNode;
  children: ReactNode;
}

export default function PortalShell({
  portalTitle,
  roleLabel,
  guardTitle,
  guardMessage,
  navItems,
  activeNavId,
  onSelectNav,
  darkWorkspace,
  onToggleDark,
  progressPercent,
  sidebarFooter,
  children,
}: PortalShellProps) {
  const router = useRouter();
  const { user, isHydrated, logout } = useAuth();

  const handleSignOut = () => {
    logout();
    router.push("/login");
  };

  // Centered Auth Guard Lock Screen
  if (isHydrated && !user) {
    return (
      <div className="relative flex min-h-screen w-full items-center justify-center p-4 bg-[#061226]">
        <LuxuryBackdrop />
        <div className="relative z-10 max-w-md w-full rounded-3xl bg-[#0B1F3A] border border-[#C9A24B]/50 p-8 text-center text-white shadow-2xl">
          <Lock size={36} className="text-[#E9D49A] mx-auto mb-4" />
          <h1
            className="text-2xl mb-2"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {guardTitle}
          </h1>
          <p className="text-sm text-slate-300 mb-6">{guardMessage}</p>
          <Link
            href="/login"
            className="inline-flex items-center justify-center w-full py-3 rounded-xl btn-gold-shimmer font-bold text-xs uppercase tracking-wider"
          >
            Go to Academy Login
          </Link>
        </div>
      </div>
    );
  }

  const wsBg = darkWorkspace
    ? "bg-[#0B1424] text-white"
    : "bg-[#F3F6FA] text-slate-900";

  return (
    <div className={`min-h-screen flex flex-col ${wsBg} transition-colors duration-200`}>
      {/* ── Dedicated Top Bar ── */}
      <header className="sticky top-0 z-50 h-16 bg-[#061226] text-white border-b border-[#C9A24B]/30 px-4 lg:px-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <Link href="/" className="flex items-center gap-2.5 flex-shrink-0">
            <div className="w-8 h-8 rounded border border-[#C9A24B]/60 bg-[#0B1F3A] flex items-center justify-center">
              <span
                className="text-gold-metallic text-xs font-bold"
                style={{ fontFamily: "var(--font-display)" }}
              >
                RVM
              </span>
            </div>
            <span
              className="hidden sm:inline text-sm text-white tracking-wide"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {portalTitle}
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-2 text-xs text-slate-400 min-w-0">
            <ChevronRight size={14} className="text-[#C9A24B] flex-shrink-0" />
            <span className="text-[#E9D49A] font-semibold truncate">
              {navItems.find((n) => n.id === activeNavId)?.label}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3 flex-shrink-0">
          {typeof progressPercent === "number" && (
            <div className="hidden sm:flex items-center gap-2.5 mr-1">
              <div className="w-24 lg:w-32 h-2 rounded-full bg-[#0B1F3A] border border-[#C9A24B]/30 overflow-hidden">
                <motion.div
                  className="h-full bg-gold-metallic rounded-full"
                  initial={false}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              <span className="text-xs font-semibold text-[#E9D49A] whitespace-nowrap">
                {progressPercent}%
              </span>
            </div>
          )}

          <span className="hidden xl:inline-block px-2.5 py-1 rounded-full bg-[#0B1F3A] border border-[#C9A24B]/35 text-[#E9D49A] text-[10px] font-bold uppercase tracking-wider">
            {user?.name ?? roleLabel} · {roleLabel}
          </span>

          <button
            onClick={onToggleDark}
            className="p-2 rounded-lg border border-[#C9A24B]/35 bg-[#0B1F3A] hover:border-[#E9D49A] text-[#E9D49A] transition-colors"
            aria-label={
              darkWorkspace
                ? "Switch to Mist Light workspace"
                : "Switch to Deep Slate Dark workspace"
            }
            title={darkWorkspace ? "Mist Light Mode" : "Deep Slate Dark Mode"}
          >
            {darkWorkspace ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          <button
            onClick={handleSignOut}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#C9A24B]/35 bg-[#0B1F3A] hover:border-[#E9D49A] text-slate-200 hover:text-[#E9D49A] text-xs font-semibold transition-colors"
          >
            <LogOut size={13} />
            <span className="hidden lg:inline">Switch Role / Sign Out</span>
          </button>
        </div>
      </header>

      {/* ── Body: Shared ERP Sidebar + Main Workspace ── */}
      <div className="flex-1 flex flex-col lg:flex-row">
        <aside className="w-full lg:w-64 flex-shrink-0 bg-[#061226] text-white border-b lg:border-b-0 lg:border-r border-[#C9A24B]/25 flex flex-col justify-between">
          <div className="p-4">
            <div className="hidden lg:block px-3 pb-3 mb-3 border-b border-[#C9A24B]/20">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E9D49A]">
                {roleLabel} Workspace
              </p>
              <p className="text-xs text-slate-300 mt-0.5 truncate">
                {user?.name ?? roleLabel}
              </p>
            </div>

            <nav className="flex lg:flex-col gap-1.5 overflow-x-auto pb-1 lg:pb-0">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeNavId === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onSelectNav(item.id)}
                    className={[
                      "flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap flex-shrink-0",
                      isActive
                        ? "bg-gold-metallic text-[#061226] shadow-[0_4px_18px_rgba(201,162,75,0.3)]"
                        : "text-slate-300 hover:bg-[#0B1F3A] hover:text-white",
                    ].join(" ")}
                  >
                    <Icon size={16} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {sidebarFooter && (
            <div className="hidden lg:block p-4 border-t border-[#C9A24B]/20">
              {sidebarFooter}
            </div>
          )}
        </aside>

        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

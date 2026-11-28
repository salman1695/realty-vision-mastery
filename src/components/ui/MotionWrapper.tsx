"use client";

import { ReactNode } from "react";
import { motion, type Variants } from "framer-motion";

// ── Shared Variant Definitions ───────────────────────────────────────
const fadeInUpVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const luxuryCardVariants: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// ── FadeInUp ─────────────────────────────────────────────────────────
interface FadeInUpProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  /** Set true for elements that should be visible immediately (e.g. hero) */
  immediate?: boolean;
}

export function FadeInUp({
  children,
  delay = 0,
  className,
  immediate = false,
}: FadeInUpProps) {
  if (immediate) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={{
        hidden: fadeInUpVariants.hidden,
        visible: {
          ...fadeInUpVariants.visible,
          transition: {
            ...(fadeInUpVariants.visible as { transition: object }).transition,
            delay,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

// ── LuxuryCard ───────────────────────────────────────────────────────
interface LuxuryCardProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  /** Enable gold border glow on hover */
  glowOnHover?: boolean;
}

export function LuxuryCard({
  children,
  delay = 0,
  className = "",
  glowOnHover = true,
}: LuxuryCardProps) {
  return (
    <motion.div
      className={[
        "relative rounded-sm border border-[#d4af37]/20 bg-[#1a202c]",
        "transition-colors duration-300",
        glowOnHover
          ? "hover:border-[#d4af37]/50 hover:shadow-[0_0_30px_rgba(212,175,55,0.08)]"
          : "",
        className,
      ].join(" ")}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      variants={{
        hidden: luxuryCardVariants.hidden,
        visible: {
          ...luxuryCardVariants.visible,
          transition: {
            ...(luxuryCardVariants.visible as { transition: object }).transition,
            delay,
          },
        },
      }}
      whileHover={glowOnHover ? { y: -2 } : undefined}
    >
      {/* Subtle top gold line */}
      <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-[#d4af37]/40 to-transparent" />
      {children}
    </motion.div>
  );
}

// ── StaggerContainer ─────────────────────────────────────────────────
interface StaggerContainerProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
}

export function StaggerContainer({
  children,
  className,
  staggerDelay = 0.1,
}: StaggerContainerProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
            delayChildren: 0.1,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

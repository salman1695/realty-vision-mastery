"use client";

import { useEffect, useRef } from "react";

interface LuxuryBackdropProps {
  /** Enable interactive mouse-follow gold radial spotlight */
  enableSpotlight?: boolean;
}

/**
 * Executive Navy (#061226 -> #0B1F3A) backdrop with radial #17355F highlight,
 * masked subtle architectural grid/mesh, and smooth cursor-follow gold spotlight.
 */
export default function LuxuryBackdrop({ enableSpotlight = true }: LuxuryBackdropProps) {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enableSpotlight) return;
    const handleMove = (e: MouseEvent) => {
      if (!glowRef.current) return;
      glowRef.current.style.setProperty("--x", `${e.clientX}px`);
      glowRef.current.style.setProperty("--y", `${e.clientY}px`);
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [enableSpotlight]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Executive Navy Radial + Linear Gradient */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(1100px 600px at 78% 30%, #17355F 0%, transparent 60%), linear-gradient(180deg, #061226, #0B1F3A)",
        }}
      />

      {/* Masked Subtle Architectural Grid */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(201,162,75,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(201,162,75,0.6) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 40%, black 35%, transparent 100%)",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 40%, black 35%, transparent 100%)",
        }}
      />

      {/* Subtle Ambient Mesh Highlights */}
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#C9A24B]/8 blur-[120px]" />
      <div className="absolute -bottom-24 right-1/4 w-96 h-96 rounded-full bg-[#17355F]/40 blur-[120px]" />

      {/* Desktop Cursor-Follow Gold Radial Spotlight */}
      {enableSpotlight && (
        <div
          id="glow"
          ref={glowRef}
          className="hidden lg:block fixed inset-0 z-0 pointer-events-none"
          style={
            {
              "--x": "60%",
              "--y": "30%",
              background:
                "radial-gradient(600px circle at var(--x) var(--y), rgba(201,162,75,0.12), transparent 60%)",
            } as React.CSSProperties
          }
        />
      )}
    </div>
  );
}

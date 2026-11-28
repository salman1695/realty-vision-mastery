"use client";

import { useState, useEffect } from "react";

interface LuxuryBackdropProps {
  /** Enable interactive mouse-follow gold radial spotlight (#glow) on hero sections */
  enableSpotlight?: boolean;
}

/**
 * Executive Navy (#061226 -> #0B1F3A) backdrop with radial #17355F highlight,
 * masked subtle architectural grid, and optional mouse-follow gold spotlight (#glow).
 */
export default function LuxuryBackdrop({ enableSpotlight = false }: LuxuryBackdropProps) {
  const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (!enableSpotlight) return;
    const handleMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [enableSpotlight]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Exact Navy Radial + Linear Gradient */}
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

      {/* Desktop Mouse-Follow Gold Radial Spotlight (#glow) */}
      {enableSpotlight && mousePos && (
        <div
          id="glow"
          className="hidden lg:block fixed inset-0 z-0 pointer-events-none transition-opacity duration-300"
          style={{
            background: `radial-gradient(520px circle at ${mousePos.x}px ${mousePos.y}px, rgba(201, 162, 75, 0.12), transparent 70%)`,
          }}
        />
      )}
    </div>
  );
}

"use client";

import { MotionConfig } from "motion/react";
import { useEffect } from "react";

/**
 * Respects the visitor's "reduce motion" OS setting for every animation, and
 * feeds the pointer position to any `.spotlight` card (see globals.css).
 * One listener for the whole page is cheaper than one per card.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const card = (e.target as Element | null)?.closest?.<HTMLElement>(".spotlight");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

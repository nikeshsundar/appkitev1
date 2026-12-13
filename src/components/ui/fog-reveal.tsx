"use client";

import { animate, motion, useMotionTemplate, useMotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";

/**
 * Text sits under a layer of fog; a clear "lens" follows the cursor.
 * When the pointer isn't over it (or on touch screens) the lens sweeps by itself.
 * Technique inspired by "Fog Reveal Text" from StackBits (stackbits.dev, © Samit Kapoor);
 * independent implementation with hooks at the top level and resize-safe coordinates.
 */
export function FogReveal({ children, className, radius = 190 }: { children: React.ReactNode; className?: string; radius?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [hover, setHover] = useState(false);

  const mask = useMotionTemplate`radial-gradient(circle ${radius}px at ${x}px ${y}px, transparent 0%, transparent 35%, black 80%)`;

  // Auto-sweep when idle
  useEffect(() => {
    if (hover || !ref.current) return;
    const el = ref.current;
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    y.set(h / 2);
    const cx = animate(x, [w * 0.1, w * 0.9], { duration: 5, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" });
    const cy = animate(y, [h * 0.3, h * 0.7], { duration: 3.3, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" });
    return () => {
      cx.stop();
      cy.stop();
    };
  }, [hover, x, y]);

  return (
    <div
      ref={ref}
      className={clsx("relative", className)}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={() => setHover(false)}
    >
      {children}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -inset-2 backdrop-blur-[7px]"
        style={{ maskImage: mask, WebkitMaskImage: mask }}
      />
    </div>
  );
}

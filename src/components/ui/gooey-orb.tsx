"use client";

import { motion } from "motion/react";
import { useId } from "react";

/**
 * A living "metaball" orb: several soft circles drift around and melt into one shape.
 * Uses the SVG gooey filter (blur + alpha threshold), the technique behind
 * StackBits' "Apple Spotlight" blob (stackbits.dev, © Samit Kapoor). Independent implementation.
 */
type GooeyOrbProps = {
  size?: number;
  colors?: [string, string, string];
  className?: string;
};

const PATHS = [
  { x: [0, 0.18, -0.1, 0], y: [0, -0.14, 0.12, 0], d: 5.5 },
  { x: [0, -0.2, 0.12, 0], y: [0, 0.1, -0.16, 0], d: 6.5 },
  { x: [0, 0.12, 0.16, 0], y: [0, 0.18, -0.08, 0], d: 7.5 },
];

export function GooeyOrb({ size = 40, colors = ["#0a52e3", "#5b8cff", "#9cb9f2"], className }: GooeyOrbProps) {
  const id = useId().replace(/:/g, "");
  const blob = size * 0.62;

  return (
    <span className={className} style={{ width: size, height: size, display: "inline-block", position: "relative" }} aria-hidden>
      <svg width="0" height="0" className="absolute">
        <defs>
          <filter id={`goo-${id}`}>
            <feGaussianBlur in="SourceGraphic" stdDeviation={size / 10} result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9" />
          </filter>
        </defs>
      </svg>
      <span className="absolute inset-0" style={{ filter: `url(#goo-${id})` }}>
        {PATHS.map((p, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full"
            style={{
              width: blob,
              height: blob,
              left: (size - blob) / 2,
              top: (size - blob) / 2,
              background: `radial-gradient(circle at 35% 30%, ${colors[(i + 2) % 3]}, ${colors[i]})`,
            }}
            animate={{ x: p.x.map((v) => v * size), y: p.y.map((v) => v * size) }}
            transition={{ duration: p.d, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </span>
      {/* glossy highlight */}
      <span
        className="pointer-events-none absolute rounded-full bg-white/50 blur-[2px]"
        style={{ width: size * 0.22, height: size * 0.14, left: size * 0.3, top: size * 0.24 }}
      />
    </span>
  );
}

"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useId, useRef } from "react";
import clsx from "clsx";

/**
 * Original painterly landscape drawn entirely in SVG: soft sky, drifting clouds,
 * layered hills with a brush-texture filter, and edges that melt into the page.
 * Layers move at different speeds on scroll (parallax).
 */
export function Landscape({ className, variant = "dawn" }: { className?: string; variant?: "dawn" | "dusk" }) {
  const ref = useRef<HTMLDivElement>(null);
  const id = useId().replace(/:/g, "");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const far = useTransform(scrollYProgress, [0, 1], [-20, 30]);
  const mid = useTransform(scrollYProgress, [0, 1], [-10, 60]);
  const near = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const sun = useTransform(scrollYProgress, [0, 1], [-30, 40]);

  const sky =
    variant === "dawn"
      ? ["#faf9f6", "#c9d8f7", "#8eaeed", "#b7b9e6", "#f1c3a7", "#f8dcc6"]
      : ["#faf9f6", "#d3dcf5", "#9fb5ea", "#c8b5dc", "#f2b99a", "#f9d4b9"];

  return (
    <div
      ref={ref}
      aria-hidden
      className={clsx("pointer-events-none select-none", className)}
      style={{
        maskImage: "radial-gradient(ellipse 62% 70% at 50% 52%, black 42%, transparent 78%)",
        WebkitMaskImage: "radial-gradient(ellipse 62% 70% at 50% 52%, black 42%, transparent 78%)",
      }}
    >
      <svg viewBox="0 0 1600 760" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
        <defs>
          <linearGradient id={`sky-${id}`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={sky[0]} />
            <stop offset="18%" stopColor={sky[1]} />
            <stop offset="40%" stopColor={sky[2]} />
            <stop offset="56%" stopColor={sky[3]} />
            <stop offset="70%" stopColor={sky[4]} />
            <stop offset="100%" stopColor={sky[5]} />
          </linearGradient>
          <radialGradient id={`sun-${id}`} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#fff6ea" stopOpacity="1" />
            <stop offset="40%" stopColor="#ffe1c4" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#ffd2b0" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`far-${id}`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#8d9bd8" />
            <stop offset="100%" stopColor="#b5a9d6" />
          </linearGradient>
          <linearGradient id={`mid-${id}`} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#8aa7b8" />
            <stop offset="40%" stopColor="#9fb48f" />
            <stop offset="100%" stopColor="#e2bd84" />
          </linearGradient>
          <linearGradient id={`near-${id}`} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#f5b36b" />
            <stop offset="50%" stopColor="#ef9a55" />
            <stop offset="100%" stopColor="#f6c27f" />
          </linearGradient>
          <linearGradient id={`near-shade-${id}`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#fff2d6" stopOpacity="0.55" />
            <stop offset="35%" stopColor="#fff2d6" stopOpacity="0" />
          </linearGradient>
          {/* brush texture: warps edges and adds strokes */}
          <filter id={`brush-${id}`} x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.012 0.06" numOctaves="3" seed="7" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="18" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <filter id={`grass-${id}`}>
            <feTurbulence type="fractalNoise" baseFrequency="0.004 0.18" numOctaves="2" seed="3" result="n" />
            <feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 0.93  0 0 0 0 0.78  0 0 0 1.6 -0.75" result="strokes" />
            <feComposite in="strokes" in2="SourceGraphic" operator="in" />
          </filter>
          <filter id={`soft-${id}`}>
            <feGaussianBlur stdDeviation="14" />
          </filter>
          <filter id={`haze-${id}`}>
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>

        <rect width="1600" height="760" fill={`url(#sky-${id})`} />

        <motion.g style={{ y: sun }}>
          <circle cx="1080" cy="420" r="260" fill={`url(#sun-${id})`} />
        </motion.g>

        {/* clouds drifting */}
        <g filter={`url(#soft-${id})`} opacity="0.85">
          <motion.g animate={{ x: [0, -60, 0] }} transition={{ duration: 40, repeat: Infinity, ease: "easeInOut" }}>
            <ellipse cx="330" cy="240" rx="220" ry="34" fill="#ffffff" />
            <ellipse cx="420" cy="220" rx="120" ry="26" fill="#ffffff" />
            <ellipse cx="1240" cy="190" rx="260" ry="30" fill="#ffffff" opacity="0.9" />
          </motion.g>
          <motion.g animate={{ x: [0, 80, 0] }} transition={{ duration: 55, repeat: Infinity, ease: "easeInOut" }}>
            <ellipse cx="820" cy="300" rx="300" ry="22" fill="#fff4ea" opacity="0.8" />
            <ellipse cx="160" cy="360" rx="200" ry="18" fill="#ffe9da" opacity="0.7" />
          </motion.g>
        </g>

        {/* far mountains */}
        <motion.g style={{ y: far }} filter={`url(#haze-${id})`} opacity="0.75">
          <path
            d="M0 470 C 120 440, 210 400, 330 418 C 430 432, 500 380, 620 392 C 760 404, 820 440, 950 424 C 1080 408, 1160 372, 1290 390 C 1420 408, 1500 440, 1600 430 L1600 760 L0 760 Z"
            fill={`url(#far-${id})`}
          />
        </motion.g>

        {/* mid hills */}
        <motion.g style={{ y: mid }} filter={`url(#brush-${id})`}>
          <path
            d="M-20 540 C 140 470, 300 470, 430 510 C 560 550, 640 500, 760 488 C 900 474, 1000 520, 1120 500 C 1260 476, 1400 470, 1620 520 L1620 760 L-20 760 Z"
            fill={`url(#mid-${id})`}
          />
          <path
            d="M-20 600 C 160 560, 320 590, 480 580 C 640 570, 700 540, 820 550 L 820 760 L -20 760 Z"
            fill="#9cb7a0"
            opacity="0.55"
          />
        </motion.g>

        {/* near golden hill */}
        <motion.g style={{ y: near }}>
          <g filter={`url(#brush-${id})`}>
            <path
              d="M380 760 C 520 640, 700 590, 880 560 C 1040 534, 1180 520, 1320 548 C 1440 572, 1540 610, 1640 650 L1640 760 Z"
              fill={`url(#near-${id})`}
            />
            <path
              d="M380 760 C 520 640, 700 590, 880 560 C 1040 534, 1180 520, 1320 548 C 1440 572, 1540 610, 1640 650 L1640 760 Z"
              fill={`url(#near-shade-${id})`}
            />
          </g>
          <path
            d="M380 760 C 520 640, 700 590, 880 560 C 1040 534, 1180 520, 1320 548 C 1440 572, 1540 610, 1640 650 L1640 760 Z"
            filter={`url(#grass-${id})`}
            fill="#fff"
            opacity="0.28"
          />
        </motion.g>

        {/* left foreground hill */}
        <motion.g style={{ y: near }} filter={`url(#brush-${id})`}>
          <path
            d="M-60 760 C -10 690, 120 650, 270 660 C 400 668, 500 712, 590 760 Z"
            fill={`url(#near-${id})`}
            opacity="0.92"
          />
          <path
            d="M-60 760 C -10 690, 120 650, 270 660 C 400 668, 500 712, 590 760 Z"
            fill={`url(#near-shade-${id})`}
          />
        </motion.g>
      </svg>
    </div>
  );
}

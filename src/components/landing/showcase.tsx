"use client";

import { motion } from "motion/react";
import { ArrowRight, Play, TrendingUp } from "lucide-react";
import { SAMPLE_APPS } from "@/lib/sample-data";
import { AppIcon } from "@/components/ui/app-icon";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { buildPath } from "@/components/ui/sparkline";
import { playLaunchVideo } from "./launch-video";

const VIEW = { once: true, margin: "-80px" } as const;
const BREAKOUT = [8, 9, 8, 10, 9, 11, 10, 12, 14, 19, 27, 38, 52, 68, 81, 96];

/** Two large "story" cards with bold visuals, like video case-study tiles. */
export function Showcase() {
  return (
    <section id="product" className="dash-t scroll-mt-20 px-5 pb-0 pt-24 sm:px-9 sm:pt-28">
      <SectionHeading
        eyebrow={"Built for indie developers"}
        title="See what's breaking out before everyone else does"
      />

      <div className="mt-12 grid gap-5 lg:grid-cols-[1.55fr_1fr]">
        {/* Card 1: breakout story */}
        <Reveal className="group relative h-[440px] overflow-hidden rounded-[6px] bg-[#0b1e57] sm:h-[460px]">
          <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_80%_0%,#2f6bff_0%,transparent_55%),radial-gradient(90%_70%_at_0%_100%,#f08a52_0%,transparent_55%)] opacity-90 transition-transform duration-[1.2s] group-hover:scale-105" />
          <BreakoutChart />
          <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          <div className="absolute left-7 top-7 flex items-center gap-2.5 rounded-full bg-white/10 py-1.5 pl-1.5 pr-3.5 backdrop-blur-md">
            <AppIcon icon={SAMPLE_APPS[2].icon} tint={SAMPLE_APPS[2].tint} size={30} />
            <span className="text-sm font-medium text-white">{SAMPLE_APPS[2].name}</span>
            <span className="flex items-center gap-1 font-mono text-xs text-[#8ef0c5]">
              <TrendingUp size={12} /> +203
            </span>
          </div>
          <div className="absolute inset-x-7 bottom-7">
            <h3 className="max-w-md text-[22px] font-medium leading-snug tracking-[-0.02em] text-white sm:text-[26px]">
              A fitness app climbed 203 places in 14 days. We flagged it on day 9.
            </h3>
            <button
              onClick={playLaunchVideo}
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/50 px-4 py-2 text-sm font-medium text-white backdrop-blur transition-colors hover:bg-white hover:text-ink"
            >
              <Play size={14} className="fill-current" /> Watch how
            </button>
          </div>
          <span className="absolute right-7 top-8 text-[10px] font-medium uppercase tracking-[0.14em] text-white/50">Sample data</span>
        </Reveal>

        {/* Card 2: niche heatmap */}
        <Reveal delay={0.1} className="group relative h-[440px] overflow-hidden rounded-[6px] bg-[#f4e7da] sm:h-[460px]">
          <div className="absolute inset-0 bg-[radial-gradient(100%_70%_at_100%_0%,#f6c7a8_0%,transparent_60%),radial-gradient(80%_70%_at_0%_100%,#c9d8f7_0%,transparent_60%)] transition-transform duration-[1.2s] group-hover:scale-105" />
          <Heatmap />
          <div className="absolute inset-x-7 bottom-7">
            <h3 className="max-w-sm text-[22px] font-medium leading-snug tracking-[-0.02em] text-ink sm:text-[26px]">
              Sleep and recovery apps are heating up. Supply hasn&apos;t caught up.
            </h3>
            <a
              href="#explore"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-ink/30 px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-white"
            >
              Explore niches <ArrowRight size={14} />
            </a>
          </div>
        </Reveal>
      </div>
      <div className="h-24 sm:h-28" />
    </section>
  );
}

function BreakoutChart() {
  const w = 700;
  const h = 300;
  const { d, pts } = buildPath(BREAKOUT, w, h, 10);
  const bp = pts[8];
  const last = pts[pts.length - 1];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="absolute inset-x-0 top-20 h-[42%] w-full" aria-hidden>
      <defs>
        <linearGradient id="sc-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d={`${d} L ${last[0]} ${h} L ${pts[0][0]} ${h} Z`}
        fill="url(#sc-fill)"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={VIEW}
        transition={{ delay: 1.3, duration: 1 }}
      />
      <motion.path
        d={d}
        fill="none"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={VIEW}
        transition={{ duration: 2, ease: "easeInOut" }}
      />
      <motion.line
        x1={bp[0]}
        x2={bp[0]}
        y1={0}
        y2={h}
        stroke="white"
        strokeOpacity="0.5"
        strokeDasharray="4 6"
        vectorEffect="non-scaling-stroke"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={VIEW}
        transition={{ delay: 1 }}
      />
    </svg>
  );
}

const HEAT = [
  [0.2, 0.3, 0.45, 0.6, 0.8, 1],
  [0.15, 0.25, 0.3, 0.45, 0.55, 0.7],
  [0.45, 0.42, 0.4, 0.38, 0.36, 0.34],
  [0.1, 0.2, 0.3, 0.42, 0.58, 0.74],
];
const HEAT_ROWS = ["Sleep", "Recovery", "Meditation", "Habit tracking"];

function Heatmap() {
  return (
    <div className="absolute inset-x-7 top-8">
      <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-ink/50">Demand vs. supply · 6 months</p>
      <div className="mt-4 space-y-2">
        {HEAT.map((row, r) => (
          <div key={r} className="flex items-center gap-2">
            <span className="w-24 shrink-0 text-xs text-ink/60">{HEAT_ROWS[r]}</span>
            {row.map((v, c) => (
              <motion.span
                key={c}
                className="h-8 flex-1 rounded-[4px]"
                style={{ background: `rgba(229, 83, 58, ${0.08 + v * 0.75})` }}
                initial={{ opacity: 0, scaleY: 0.3 }}
                whileInView={{ opacity: 1, scaleY: 1 }}
                viewport={VIEW}
                transition={{ delay: 0.2 + (r * 6 + c) * 0.035, duration: 0.5 }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  Bell,
  CalendarPlus,
  ChartLine,
  Check,
  Database,
  DollarSign,
  Eye,
  Flame,
  Gauge,
  Layers,
  Radar,
  RefreshCw,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { SAMPLE_APPS } from "@/lib/sample-data";
import { AppIcon } from "@/components/ui/app-icon";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Sparkline, buildPath } from "@/components/ui/sparkline";

const STEP_MS = 7000;

type Tile = { title: string; body: string; visual: React.ReactNode; tone: "blue" | "paper" };
type Step = { name: string; tiles: [Tile, Tile] };

const STEPS: Step[] = [
  {
    name: "Collect",
    tiles: [
      { title: "Daily snapshots", body: "Charts, ratings, prices and versions for thousands of apps, captured every 24 hours.", visual: <SnapshotVisual />, tone: "blue" },
      { title: "History that compounds", body: "Every snapshot is kept, so you can replay any app's rise from its first day.", visual: <HistoryVisual />, tone: "paper" },
    ],
  },
  {
    name: "Detect",
    tiles: [
      { title: "Breakout detection", body: "Rating velocity and rank acceleration flag apps that are genuinely taking off.", visual: <BreakoutVisual />, tone: "blue" },
      { title: "Ranking trajectories", body: "Daily chart positions by category, with the noise smoothed out.", visual: <RankVisual />, tone: "paper" },
    ],
  },
  {
    name: "Validate",
    tiles: [
      { title: "Niche opportunity score", body: "Demand, competition and quality gaps, rolled into one number per niche.", visual: <ScoreVisual />, tone: "blue" },
      { title: "Pricing benchmarks", body: "What winners in a niche charge, and how they package it.", visual: <PricingVisual />, tone: "paper" },
    ],
  },
  {
    name: "Track",
    tiles: [
      { title: "Watchlists", body: "Follow competitors and niches you care about, all in one place.", visual: <WatchlistVisual />, tone: "blue" },
      { title: "Instant alerts", body: "Get pinged when a rival climbs, drops, reprices or ships an update.", visual: <AlertsVisual />, tone: "paper" },
    ],
  },
];

const FEATURES: { icon: LucideIcon; title: string; body: string }[] = [
  { icon: Radar, title: "New launch radar", body: "Every new app in your categories, the day it gains traction." },
  { icon: Flame, title: "Breakout feed", body: "A daily list of the fastest-rising apps, ranked by momentum." },
  { icon: ChartLine, title: "Rank history", body: "Category chart positions over time, stored forever." },
  { icon: Layers, title: "Niche explorer", body: "Slice the store by category, age, price and growth." },
  { icon: Users, title: "Developer portfolios", body: "See every app a studio ships and how each one performs." },
  { icon: DollarSign, title: "Monetization intel", body: "Business models, price points and trial usage by niche." },
  { icon: Bell, title: "Custom alerts", body: "Rules like “new app in Health with 500+ ratings in 30 days”." },
  { icon: Database, title: "Exports & API", body: "CSV exports today, an API for your own tools soon." },
];

export function HowItWorks() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % STEPS.length), STEP_MS);
    return () => clearTimeout(t);
  }, [active, paused]);

  const step = STEPS[active];

  return (
    <section id="how" className="dash-t scroll-mt-20">
      <div className="px-5 py-24 sm:py-28">
        <SectionHeading
          align="center"
          eyebrow="How it works"
          title="The data platform for your next app"
          description="Collect, detect, validate, track: a repeatable method for picking what to build."
        />
      </div>

      {/* tabs */}
      <div className="dash-t flex justify-center px-4 py-3" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div role="tablist" className="flex gap-1 overflow-x-auto">
          {STEPS.map((s, i) => (
            <button
              key={s.name}
              role="tab"
              aria-selected={active === i}
              onClick={() => setActive(i)}
              className={clsx(
                "relative rounded-full px-4 py-2 text-[16px] transition-colors sm:px-5",
                active === i ? "text-ink" : "text-ink/45 hover:text-ink/75",
              )}
            >
              {active === i && (
                <motion.span
                  layoutId="tab-pill"
                  className="absolute inset-0 rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08),0_0_0_1px_rgba(0,0,0,0.05)]"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              {/* progress line */}
              {active === i && (
                <span className="absolute left-1/2 top-1 h-[2px] w-6 -translate-x-1/2 overflow-hidden rounded-full bg-ink/15">
                  <motion.span
                    key={`${active}-${paused}`}
                    className="block h-full bg-ink"
                    initial={{ width: paused ? "100%" : "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: paused ? 0 : STEP_MS / 1000, ease: "linear" }}
                  />
                </span>
              )}
              <span className="relative">{s.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="dash-t grid md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {step.tiles.map((tile, i) => (
            <motion.div
              key={`${step.name}-${i}`}
              initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, filter: "blur(6px)", transition: { duration: 0.2 } }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={clsx("flex flex-col", i === 0 && "md:dash-r", i === 0 && "max-md:dash-b")}
            >
              <div className={clsx("relative h-[300px] overflow-hidden sm:h-[340px]", tile.tone === "blue" ? "wash-blue" : "bg-paper-2")}>
                {tile.visual}
              </div>
              <div className="p-7 sm:p-9">
                <h3 className="text-[19px] tracking-[-0.01em] text-ink">{tile.title}</h3>
                <p className="mt-2 max-w-md text-[15.5px] leading-relaxed text-ink/60">{tile.body}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* feature tiles */}
      <div className="dash-t grid sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((f, i) => (
          <Reveal
            key={f.title}
            delay={(i % 4) * 0.06}
            className="spotlight group dash-b dash-r p-7 transition-colors duration-300 hover:bg-white sm:p-9 [&:nth-child(2n)]:max-lg:border-r-0 lg:[&:nth-child(4n)]:border-r-0 [&:nth-last-child(-n+4)]:lg:border-b-0"
          >
            <f.icon size={20} strokeWidth={1.6} className="text-ink transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-blue" />
            <h3 className="mt-5 text-[17px] tracking-[-0.01em] text-ink">{f.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink/60">{f.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ───────────────────────── Tile visuals ───────────────────────── */

function FloatCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={clsx("card-float absolute rounded-xl", className)}>{children}</div>;
}

const SNAP_ROWS = ["Top Free · Health & Fitness", "Top Paid · Productivity", "Top Grossing · Finance", "New · Education"];

function SnapshotVisual() {
  return (
    <>
      <motion.span
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
        className="card-float absolute right-[12%] top-8 flex items-center gap-2 rounded-full px-3 py-1.5 text-xs text-ink/70"
      >
        <RefreshCw size={12} className="animate-spin [animation-duration:3s]" /> Next run in 4h
      </motion.span>
      <FloatCard className="left-1/2 top-[22%] w-[min(360px,84%)] -translate-x-1/2">
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <span className="text-sm font-medium">Snapshot · today</span>
          <span className="font-mono text-[11px] text-muted">06:00 UTC</span>
        </div>
        <ul className="space-y-2.5 px-4 py-3.5">
          {SNAP_ROWS.map((r, i) => (
            <li key={r} className="flex items-center justify-between text-[13px] text-ink/75">
              {r}
              <motion.span
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.5 + i * 0.35, type: "spring", stiffness: 400, damping: 18 }}
                className="grid size-5 place-items-center rounded-full bg-mint/15 text-mint"
              >
                <Check size={12} strokeWidth={3} />
              </motion.span>
            </li>
          ))}
        </ul>
      </FloatCard>
    </>
  );
}

function HistoryVisual() {
  const cells = Array.from({ length: 7 * 12 }, (_, i) => i);
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div>
        <div className="mb-3 flex items-center gap-2 text-xs text-ink/55">
          <CalendarPlus size={13} /> 84 days of snapshots
        </div>
        <div className="grid grid-flow-col grid-rows-7 gap-1.5">
          {cells.map((i) => {
            const v = ((i * 37) % 11) / 10;
            return (
              <motion.span
                key={i}
                className="size-3.5 rounded-[3px] sm:size-4"
                style={{ background: `rgba(10, 82, 227, ${0.12 + v * 0.7})` }}
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.15 + i * 0.012, duration: 0.3 }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

function BreakoutVisual() {
  const app = SAMPLE_APPS[2];
  return (
    <FloatCard className="left-1/2 top-1/2 w-[min(360px,84%)] -translate-x-1/2 -translate-y-1/2 p-4">
      <div className="flex items-center gap-3">
        <AppIcon icon={app.icon} tint={app.tint} size={40} />
        <div className="flex-1">
          <p className="text-sm font-medium">{app.name}</p>
          <p className="text-xs text-muted">Health &amp; Fitness · 18 days old</p>
        </div>
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, type: "spring" }}
          className="flex items-center gap-1 rounded-full bg-coral/10 px-2 py-1 text-[11px] font-medium text-coral"
        >
          <Flame size={11} /> Breakout
        </motion.span>
      </div>
      <div className="mt-4">
        <Sparkline data={app.spark} width={320} height={80} color="#0a52e3" strokeWidth={2.5} className="h-auto w-full" />
      </div>
      <div className="mt-3 flex justify-between border-t border-line pt-3 text-xs">
        <span className="text-muted">Ratings (14d)</span>
        <span className="font-mono text-mint">+1,310</span>
      </div>
    </FloatCard>
  );
}

const RANKS = [148, 141, 132, 120, 104, 96, 71, 58, 44, 31, 22, 14, 9];

function RankVisual() {
  const w = 420;
  const h = 200;
  const { d, pts } = buildPath(RANKS.map((r) => 160 - r), w, h, 16);
  return (
    <div className="absolute inset-0 grid place-items-center px-8">
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full max-w-[440px]" aria-hidden>
        {[0.2, 0.5, 0.8].map((f) => (
          <line key={f} x1="0" x2={w} y1={h * f} y2={h * f} stroke="#252525" strokeOpacity="0.08" strokeDasharray="3 5" />
        ))}
        <motion.path
          d={d}
          fill="none"
          stroke="#252525"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.6, ease: "easeInOut" }}
        />
        {pts.map(([x, y], i) => (
          <motion.circle
            key={i}
            cx={x}
            cy={y}
            r={i === pts.length - 1 ? 5 : 2.5}
            fill={i === pts.length - 1 ? "#0a52e3" : "#252525"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.12 * i }}
          />
        ))}
      </svg>
      <motion.span
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6 }}
        className="card-float absolute right-[10%] top-[16%] rounded-full px-3 py-1.5 text-xs font-medium"
      >
        #148 → <span className="text-blue">#9</span>
      </motion.span>
    </div>
  );
}

function ScoreVisual() {
  const score = 82;
  const r = 54;
  const c = 2 * Math.PI * r;
  return (
    <FloatCard className="left-1/2 top-1/2 flex w-[min(360px,84%)] -translate-x-1/2 -translate-y-1/2 items-center gap-5 p-5">
      <svg width="132" height="132" viewBox="0 0 132 132" className="shrink-0 -rotate-90" aria-hidden>
        <circle cx="66" cy="66" r={r} fill="none" stroke="#252525" strokeOpacity="0.08" strokeWidth="10" />
        <motion.circle
          cx="66"
          cy="66"
          r={r}
          fill="none"
          stroke="#0a52e3"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c * (1 - score / 100) }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
        />
      </svg>
      <div>
        <p className="flex items-center gap-1.5 text-xs text-muted">
          <Gauge size={12} /> Opportunity score
        </p>
        <p className="mt-1 font-serif text-5xl leading-none">
          {score}
          <span className="text-xl text-muted">/100</span>
        </p>
        <p className="mt-2 text-sm font-medium">Sleep sounds</p>
        <p className="text-xs text-muted">High demand · weak supply</p>
      </div>
    </FloatCard>
  );
}

const MODELS = [
  { label: "Subscription", pct: 62 },
  { label: "Freemium + IAP", pct: 24 },
  { label: "Paid upfront", pct: 9 },
  { label: "Free / ads", pct: 5 },
];

function PricingVisual() {
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-4 px-10 sm:px-14">
      {MODELS.map((m, i) => (
        <div key={m.label}>
          <div className="mb-1.5 flex justify-between text-[13px]">
            <span className="text-ink/75">{m.label}</span>
            <span className="font-mono text-ink/50">{m.pct}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-ink/[0.07]">
            <motion.div
              className="h-full rounded-full bg-ink"
              style={{ opacity: 1 - i * 0.2 }}
              initial={{ width: 0 }}
              animate={{ width: `${m.pct}%` }}
              transition={{ delay: 0.2 + i * 0.12, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function WatchlistVisual() {
  const apps = [SAMPLE_APPS[1], SAMPLE_APPS[0], SAMPLE_APPS[9]];
  return (
    <FloatCard className="left-1/2 top-1/2 w-[min(360px,84%)] -translate-x-1/2 -translate-y-1/2">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <span className="flex items-center gap-1.5 text-sm font-medium">
          <Eye size={14} /> Competitors
        </span>
        <span className="text-[11px] text-muted">3 apps</span>
      </div>
      <ul>
        {apps.map((a, i) => (
          <motion.li
            key={a.id}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.12 }}
            className="flex items-center gap-3 px-4 py-2.5"
          >
            <AppIcon icon={a.icon} tint={a.tint} size={30} />
            <div className="flex-1">
              <p className="text-[13px] font-medium">{a.name}</p>
              <p className="text-[11px] text-muted">#{a.rank} in {a.category}</p>
            </div>
            <Sparkline data={a.spark} width={56} height={20} color="#0a52e3" fill={false} animate={false} />
          </motion.li>
        ))}
      </ul>
    </FloatCard>
  );
}

const ALERTS = [
  { app: SAMPLE_APPS[2], text: "jumped 38 places in Health & Fitness" },
  { app: SAMPLE_APPS[1], text: "changed its yearly plan to $29.99" },
  { app: SAMPLE_APPS[7], text: "is new in your niche: 540 ratings in 9 days" },
  { app: SAMPLE_APPS[9], text: "shipped v2.0 with AI summaries" },
];

function AlertsVisual() {
  const [start, setStart] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setStart((s) => (s + 1) % ALERTS.length), 2200);
    return () => clearInterval(id);
  }, []);
  const visible = [0, 1, 2].map((o) => ALERTS[(start + o) % ALERTS.length]);
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-2.5 px-8 sm:px-12">
      <AnimatePresence initial={false} mode="popLayout">
        {visible.map((a, i) => (
          <motion.div
            key={a.app.id}
            layout
            initial={{ opacity: 0, y: -24, scale: 0.95 }}
            animate={{ opacity: 1 - i * 0.25, y: 0, scale: 1 - i * 0.03 }}
            exit={{ opacity: 0, y: 24, scale: 0.92 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            className="card-float flex items-center gap-3 rounded-2xl p-2.5"
          >
            <AppIcon icon={a.app.icon} tint={a.app.tint} size={30} />
            <p className="min-w-0 flex-1 text-[12.5px] leading-snug text-ink/70">
              <span className="font-medium text-ink">{a.app.name}</span> {a.text}
            </p>
            <Bell size={13} className="mr-1 text-blue" />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

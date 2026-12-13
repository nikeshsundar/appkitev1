"use client";

import { motion, AnimatePresence } from "motion/react";
import { Bell, ChartLine, Flame, Grid3x3, Radar, Search, Star, TrendingUp } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import clsx from "clsx";
import { BRAND } from "@/lib/brand";
import { SAMPLE_APPS, formatNumber } from "@/lib/sample-data";
import { AppIcon } from "@/components/ui/app-icon";
import { Sparkline, buildPath } from "@/components/ui/sparkline";
import { CountUp } from "@/components/ui/count-up";

const ROWS = SAMPLE_APPS.slice(0, 6);
const QUERY = "launched < 90d  ·  ratings +500  ·  US";
const VELOCITY = [12, 14, 13, 18, 22, 21, 28, 34, 31, 42, 51, 58, 71, 88];

/** Row order after `tick` swaps; each swap moves one app up a place. */
function orderAfter(tick: number) {
  const order = ROWS.map((_, i) => i);
  let climber: number | null = null;
  for (let t = 1; t <= tick; t++) {
    const pos = (t % (order.length - 1)) + 1;
    climber = order[pos];
    [order[pos - 1], order[pos]] = [order[pos], order[pos - 1]];
  }
  return { order, climber };
}

/** Animated product preview. Shown inside the launch-video frame until a video is added. */
export function HeroDashboard() {
  const [tick, setTick] = useState(0);
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    if (typed >= QUERY.length) return;
    const t = setTimeout(() => setTyped((n) => n + 1), 45);
    return () => clearTimeout(t);
  }, [typed]);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => (t + 1) % 600), 2800);
    return () => clearInterval(id);
  }, []);

  const { order, climber } = useMemo(() => orderAfter(tick), [tick]);

  return (
    <div className="flex h-full flex-col bg-white text-ink">
      {/* window chrome */}
      <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="mx-auto flex items-center gap-2 rounded-full bg-paper-2 px-3 py-1 font-mono text-[11px] text-muted">
          <span className="size-1.5 rounded-full bg-mint" />
          app.{BRAND.name.toLowerCase()}.com/discover
        </div>
        <span className="hidden rounded-full border border-line px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-muted sm:block">
          Sample data
        </span>
      </div>

      <div className="flex min-h-0 flex-1">
        <aside className="hidden w-14 shrink-0 flex-col items-center gap-2 border-r border-line bg-paper/60 py-4 md:flex">
          {[Radar, Flame, ChartLine, Grid3x3, Bell].map((Icon, i) => (
            <span
              key={i}
              className={clsx("grid size-9 place-items-center rounded-xl", i === 1 ? "bg-blue-soft text-blue" : "text-ink/35")}
            >
              <Icon size={17} />
            </span>
          ))}
        </aside>

        <div className="min-w-0 flex-1 p-4 sm:p-5">
          <div className="flex items-center gap-2.5 rounded-xl border border-line bg-paper/60 px-3.5 py-2.5">
            <Search size={15} className="text-muted" />
            <span className="truncate font-mono text-[12px] text-ink-soft">
              {QUERY.slice(0, typed)}
              <span className="ml-px inline-block h-3.5 w-[2px] translate-y-0.5 animate-pulse bg-blue" />
            </span>
            <span className="ml-auto hidden rounded-md border border-line bg-white px-1.5 py-0.5 font-mono text-[10px] text-muted sm:block">
              ⌘K
            </span>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2.5 sm:gap-3">
            {[
              { label: "New apps today", value: 142, delta: "+18%", color: "text-blue" },
              { label: "Breakouts this week", value: 37, delta: "+9", color: "text-mint" },
              { label: "Hot categories", value: 5, delta: "Health ↑", color: "text-coral" },
            ].map((k) => (
              <div key={k.label} className="rounded-xl border border-line p-3">
                <p className="truncate text-[10px] text-muted sm:text-[11px]">{k.label}</p>
                <div className="mt-1 flex items-baseline gap-2">
                  <CountUp to={k.value} className="text-lg font-semibold tabular-nums sm:text-2xl" />
                  <span className={clsx("hidden text-[11px] font-medium sm:inline", k.color)}>{k.delta}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 grid gap-3 lg:grid-cols-[1.6fr_1fr]">
            <div className="rounded-xl border border-line">
              <div className="flex items-center justify-between px-3.5 py-2.5">
                <p className="flex items-center gap-1.5 text-[12px] font-medium">
                  <Flame size={13} className="text-coral" /> Breakout apps
                </p>
                <p className="font-mono text-[10px] text-muted">last 14 days</p>
              </div>
              <ul className="relative border-t border-line">
                {order.map((idx) => {
                  const app = ROWS[idx];
                  return (
                    <motion.li
                      key={app.id}
                      layout
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      className="relative grid grid-cols-[1fr_auto_auto] items-center gap-x-3 px-3.5 py-2 sm:grid-cols-[1fr_auto_auto_auto]"
                    >
                      <AnimatePresence>
                        {climber === idx && (
                          <motion.span
                            key={tick}
                            initial={{ opacity: 0.7 }}
                            animate={{ opacity: 0 }}
                            transition={{ duration: 1.6 }}
                            className="absolute inset-0 bg-gradient-to-r from-blue-soft to-transparent"
                          />
                        )}
                      </AnimatePresence>
                      <div className="relative flex min-w-0 items-center gap-2.5">
                        <AppIcon icon={app.icon} tint={app.tint} size={28} />
                        <div className="min-w-0">
                          <p className="truncate text-[12.5px] font-medium">{app.name}</p>
                          <p className="truncate text-[10.5px] text-muted">
                            {app.category} · {app.launchedDaysAgo}d old
                          </p>
                        </div>
                      </div>
                      <Sparkline data={app.spark} width={64} height={22} color="#0a52e3" className="relative hidden sm:block" />
                      <span className="relative text-right font-mono text-[11.5px] tabular-nums text-mint">
                        +{formatNumber(app.ratingsGained)}
                      </span>
                      <span className="relative flex w-12 items-center justify-end gap-0.5 font-mono text-[11px] tabular-nums text-ink-soft">
                        <TrendingUp size={11} className="text-mint" />
                        {app.rankChange}
                      </span>
                    </motion.li>
                  );
                })}
              </ul>
            </div>

            <div className="hidden flex-col rounded-xl border border-line p-3.5 lg:flex">
              <p className="text-[12px] font-medium">Rating velocity</p>
              <p className="text-[10.5px] text-muted">Health &amp; Fitness · new apps</p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-serif text-3xl">+412%</span>
                <span className="text-[11px] text-mint">vs. last month</span>
              </div>
              <VelocityChart />
              <div className="mt-3 space-y-2 border-t border-line pt-3">
                {[
                  { label: "Avg. rating", value: "4.7", icon: Star },
                  { label: "Subscription share", value: "68%", icon: TrendingUp },
                ].map((s) => (
                  <div key={s.label} className="flex items-center justify-between text-[11px]">
                    <span className="flex items-center gap-1.5 text-muted">
                      <s.icon size={11} /> {s.label}
                    </span>
                    <span className="font-mono">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function VelocityChart() {
  const w = 240;
  const h = 90;
  const { d, pts } = buildPath(VELOCITY, w, h, 4);
  const last = pts[pts.length - 1];
  return (
    <div className="relative mt-auto pt-3">
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full overflow-visible" aria-hidden>
        <defs>
          <linearGradient id="vel-fill-l" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#0a52e3" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#0a52e3" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d={`${d} L ${last[0]} ${h} L ${pts[0][0]} ${h} Z`}
          fill="url(#vel-fill-l)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1 }}
        />
        <motion.path
          d={d}
          fill="none"
          stroke="#0a52e3"
          strokeWidth="2.25"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.9, duration: 1.6, ease: "easeInOut" }}
        />
        <circle cx={last[0]} cy={last[1]} r="4" fill="#0a52e3" />
      </svg>
    </div>
  );
}

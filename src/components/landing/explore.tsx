"use client";

import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { SearchX, SlidersHorizontal, TrendingUp } from "lucide-react";
import { useMemo, useState } from "react";
import clsx from "clsx";
import { SAMPLE_APPS, formatNumber, type Category } from "@/lib/sample-data";
import { AppIcon } from "@/components/ui/app-icon";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Sparkline } from "@/components/ui/sparkline";

const WINDOWS = [30, 90, 180] as const;
const MIN_RATINGS = [250, 500, 1000] as const;
const CATS: ("All" | Category)[] = ["All", "Health", "Productivity", "Finance", "Education", "Lifestyle", "Photo"];

/** Interactive mini-explorer: filter the sample dataset like the real product would. */
export function Explore() {
  const [win, setWin] = useState<(typeof WINDOWS)[number]>(90);
  const [min, setMin] = useState<(typeof MIN_RATINGS)[number]>(500);
  const [cat, setCat] = useState<(typeof CATS)[number]>("All");

  const results = useMemo(
    () =>
      SAMPLE_APPS.filter(
        (a) => a.launchedDaysAgo <= win && a.ratingsGained >= min && (cat === "All" || a.category === cat),
      ).sort((a, b) => b.ratingsGained - a.ratingsGained),
    [win, min, cat],
  );

  return (
    <section id="explore" className="dash-t scroll-mt-20 px-5 py-24 sm:px-9 sm:py-28">
      <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
        <SectionHeading
          eyebrow="Try it"
          title="Ask the App Store real questions"
          description="“Which apps launched in the last 90 days already have 500+ new ratings?” Two clicks. Play with the filters."
        />
      </div>

      <Reveal delay={0.1} className="mt-12">
        <div className="card-float overflow-hidden rounded-2xl">
          <div className="flex items-center gap-3 overflow-x-auto border-b border-line bg-paper/60 px-5 py-3.5 font-mono text-[12.5px]">
            <SlidersHorizontal size={15} className="shrink-0 text-blue" />
            <code className="whitespace-nowrap text-ink/50">
              <span className="text-ink">apps</span>.where(
              <Token>launched</Token> &lt; <Val k={win}>{win}d</Val>, <Token>ratings_14d</Token> ≥{" "}
              <Val k={min}>{min.toLocaleString("en-US")}</Val>
              {cat !== "All" && (
                <>
                  , <Token>category</Token> = <Val k={cat}>&quot;{cat}&quot;</Val>
                </>
              )}
              )
            </code>
            <span className="ml-auto shrink-0 rounded-full border border-line bg-white px-2.5 py-1 font-sans text-[11px] text-ink/70">
              <motion.span key={results.length} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="inline-block tabular-nums">
                {results.length}
              </motion.span>{" "}
              results
            </span>
          </div>

          <div className="grid lg:grid-cols-[290px_1fr]">
            <div className="space-y-7 border-b border-line p-5 lg:border-b-0 lg:border-r">
              <Filter label="Launched within">
                <Segmented options={WINDOWS} value={win} onChange={setWin} format={(v) => `${v} days`} id="win" />
              </Filter>
              <Filter label="New ratings (14 days)">
                <Segmented options={MIN_RATINGS} value={min} onChange={setMin} format={(v) => `${formatNumber(v)}+`} id="min" />
              </Filter>
              <Filter label="Category">
                <div className="flex flex-wrap gap-1.5">
                  {CATS.map((c) => (
                    <button
                      key={c}
                      onClick={() => setCat(c)}
                      className={clsx(
                        "rounded-full border px-3 py-1.5 text-xs transition-all",
                        cat === c ? "border-blue bg-blue text-white" : "border-line bg-white text-ink/60 hover:border-ink/25 hover:text-ink",
                      )}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </Filter>
            </div>

            <div className="relative min-h-[420px] p-3 sm:p-4">
              <div className="hidden grid-cols-[1fr_90px_100px_90px_100px] gap-4 px-3 pb-2 text-[10.5px] font-medium uppercase tracking-wider text-ink/40 md:grid">
                <span>App</span>
                <span>Launched</span>
                <span>Model</span>
                <span className="text-right">Ratings 14d</span>
                <span className="text-right">Trend</span>
              </div>
              <LayoutGroup>
                <ul className="space-y-0.5">
                  <AnimatePresence mode="popLayout" initial={false}>
                    {results.map((a) => (
                      <motion.li
                        key={a.id}
                        layout
                        initial={{ opacity: 0, scale: 0.97, y: 8 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.15 } }}
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="grid grid-cols-[1fr_auto] items-center gap-4 rounded-xl px-3 py-2.5 transition-colors hover:bg-paper md:grid-cols-[1fr_90px_100px_90px_100px]"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <AppIcon icon={a.icon} tint={a.tint} size={38} />
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium">{a.name}</p>
                            <p className="truncate text-xs text-muted">
                              {a.category} · #{a.rank}{" "}
                              <span className={a.rankChange >= 0 ? "text-mint" : "text-coral"}>
                                ({a.rankChange >= 0 ? "↑" : "↓"}
                                {Math.abs(a.rankChange)})
                              </span>
                            </p>
                          </div>
                        </div>
                        <span className="hidden text-xs text-ink/65 md:block">{a.launchedDaysAgo} days ago</span>
                        <span className="hidden md:block">
                          <span className="rounded-full border border-line px-2 py-0.5 text-[11px] text-ink/65">{a.model}</span>
                        </span>
                        <span className="flex items-center justify-end gap-1 font-mono text-sm tabular-nums text-mint">
                          <TrendingUp size={12} />+{formatNumber(a.ratingsGained)}
                        </span>
                        <span className="hidden justify-end md:flex">
                          <Sparkline data={a.spark} width={90} height={28} color="#0a52e3" animate={false} />
                        </span>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              </LayoutGroup>
              <AnimatePresence>
                {results.length === 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 grid place-items-center text-center"
                  >
                    <div>
                      <SearchX className="mx-auto text-ink/30" size={28} />
                      <p className="mt-3 text-sm">No breakouts match yet</p>
                      <p className="mt-1 text-xs text-muted">That might be an open niche. Try widening the window.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
        <p className="mt-3 text-center text-xs text-ink/45">Illustrative sample data. The live product uses real App Store snapshots.</p>
      </Reveal>
    </section>
  );
}

function Token({ children }: { children: React.ReactNode }) {
  return <span className="text-blue">{children}</span>;
}

function Val({ children, k }: { children: React.ReactNode; k: string | number }) {
  return (
    <motion.span
      key={k}
      initial={{ backgroundColor: "rgba(232,163,23,0.35)" }}
      animate={{ backgroundColor: "rgba(232,163,23,0)" }}
      transition={{ duration: 0.9 }}
      className="rounded px-0.5 text-[#b4520e]"
    >
      {children}
    </motion.span>
  );
}

function Filter({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-2.5 text-xs font-medium text-ink/70">{label}</p>
      {children}
    </div>
  );
}

function Segmented<T extends number>({
  options,
  value,
  onChange,
  format,
  id,
}: {
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
  format: (v: T) => string;
  id: string;
}) {
  return (
    <div className="flex rounded-full border border-line bg-paper p-1">
      {options.map((o) => (
        <button
          key={o}
          onClick={() => onChange(o)}
          className={clsx("relative flex-1 rounded-full px-2 py-1.5 text-xs transition-colors", value === o ? "text-ink" : "text-ink/45 hover:text-ink/75")}
        >
          {value === o && (
            <motion.span
              layoutId={`seg-${id}`}
              className="absolute inset-0 rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.1)]"
              transition={{ type: "spring", stiffness: 420, damping: 34 }}
            />
          )}
          <span className="relative">{format(o)}</span>
        </button>
      ))}
    </div>
  );
}

"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import { useState } from "react";
import clsx from "clsx";
import { GhostButton, MovingBorderButton } from "@/components/ui/buttons";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

/** Prices are hypotheses from the business plan and still need validating with customers. */
const PLANS = [
  {
    name: "Free",
    monthly: 0,
    yearly: 0,
    blurb: "Poke around and see what's trending.",
    cta: "Start free",
    features: ["Top 100 breakout apps", "7 days of history", "Basic app profiles", "1 watchlist (5 apps)"],
  },
  {
    name: "Pro",
    monthly: 24,
    yearly: 19,
    blurb: "For indie devs hunting their next app.",
    cta: "Get Pro",
    featured: true,
    features: ["Full app database & filters", "Full ranking & rating history", "Breakout & new-launch alerts", "Unlimited watchlists", "Niche & pricing intelligence"],
  },
  {
    name: "Studio",
    monthly: 59,
    yearly: 49,
    blurb: "For small studios running a portfolio.",
    cta: "Get Studio",
    features: ["Everything in Pro", "CSV exports", "Developer portfolio tracking", "Custom alert rules", "3 team seats", "API access (coming soon)"],
  },
];

export function Pricing() {
  const [yearly, setYearly] = useState(true);

  return (
    <section id="pricing" className="dash-t scroll-mt-20">
      <div className="flex flex-col items-start justify-between gap-8 px-5 pb-14 pt-24 sm:px-9 sm:pt-28 lg:flex-row lg:items-end">
        <SectionHeading
          eyebrow="Pricing"
          title="Indie-friendly pricing, not enterprise"
          description="The big intelligence platforms are built for big budgets. We're built for people shipping their first, or fifth, app."
        />
        <div className="flex shrink-0 rounded-full border border-line bg-white p-1 text-sm">
          {[
            { label: "Monthly", v: false },
            { label: "Yearly · save 20%", v: true },
          ].map((o) => (
            <button
              key={o.label}
              onClick={() => setYearly(o.v)}
              className={clsx("relative rounded-full px-4 py-2 transition-colors", yearly === o.v ? "text-white" : "text-ink/60 hover:text-ink")}
            >
              {yearly === o.v && (
                <motion.span layoutId="billing-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
              )}
              <span className="relative font-medium">{o.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="dash-t grid lg:grid-cols-3">
        {PLANS.map((p, i) => {
          const price = yearly ? p.yearly : p.monthly;
          return (
            <Reveal
              key={p.name}
              delay={i * 0.08}
              className={clsx(
                "spotlight flex flex-col p-7 sm:p-9",
                i < 2 && "lg:dash-r max-lg:dash-b",
                p.featured && "bg-white",
              )}
            >
              {p.featured && <div aria-hidden className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-sky via-blue to-sky" />}
              <div className="flex items-center justify-between">
                <h3 className="text-[19px]">{p.name}</h3>
                {p.featured && <span className="rounded-full bg-blue-soft px-2.5 py-1 text-[11px] font-medium text-blue">Most popular</span>}
              </div>
              <p className="mt-1.5 text-[15px] text-ink/60">{p.blurb}</p>

              <div className="mt-8 flex h-16 items-end gap-1.5">
                <span className="mb-2 font-serif text-3xl text-ink/60">$</span>
                <div className="relative h-16 overflow-hidden">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={price}
                      initial={{ y: 40, opacity: 0, filter: "blur(4px)" }}
                      animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                      exit={{ y: -40, opacity: 0, filter: "blur(4px)" }}
                      transition={{ type: "spring", stiffness: 300, damping: 26 }}
                      className="block font-serif text-[64px] leading-[64px] tracking-[-0.03em] tabular-nums"
                    >
                      {price}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <span className="mb-2.5 text-sm text-ink/50">{price === 0 ? "forever" : "/ month"}</span>
              </div>
              <p className="mt-1 h-4 text-xs text-ink/45">
                {price !== 0 && yearly ? `Billed $${price * 12} yearly` : price !== 0 ? "Billed monthly" : ""}
              </p>

              <div className="mt-7">
                {p.featured ? (
                  <MovingBorderButton href="#cta" className="w-full [&>span:last-child]:w-full">
                    {p.cta}
                  </MovingBorderButton>
                ) : (
                  <GhostButton href="#cta" className="w-full">
                    {p.cta}
                  </GhostButton>
                )}
              </div>

              <ul className="mt-8 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-[15px] text-ink/75">
                    <Check size={16} strokeWidth={2.2} className={clsx("mt-0.5 shrink-0", p.featured ? "text-blue" : "text-ink/40")} />
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

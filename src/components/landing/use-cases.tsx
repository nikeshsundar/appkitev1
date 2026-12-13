"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef } from "react";
import { GooeyOrb } from "@/components/ui/gooey-orb";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const CASES: { title: string; body: string; colors: [string, string, string] }[] = [
  { title: "Validate an idea", body: "Check if an idea already has traction, and how crowded it is, before writing a line of code.", colors: ["#e5533a", "#ff8a6b", "#ffc2ae"] },
  { title: "Pick a niche", body: "Find categories where demand is rising faster than quality apps are shipping.", colors: ["#0fa3b1", "#4fd1dc", "#b5f0f4"] },
  { title: "Price your app", body: "Benchmark subscription tiers, trial lengths and paywall prices against the winners.", colors: ["#0a52e3", "#5b8cff", "#9cb9f2"] },
  { title: "Watch competitors", body: "Get alerted the moment a rival climbs, drops, reprices or ships something new.", colors: ["#12a46f", "#4fd69c", "#b8f0d6"] },
  { title: "Time your launch", body: "Spot seasonal spikes in your category and launch into rising demand.", colors: ["#e8a317", "#ffc857", "#ffe6a8"] },
  { title: "Study winning studios", body: "Reverse-engineer the portfolios of indie studios that keep shipping hits.", colors: ["#8b5cf6", "#b197fc", "#e0d4ff"] },
];

/** Horizontally scrolling use-case cards with arrow controls and living orb icons. */
export function UseCases() {
  const track = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.6), behavior: "smooth" });
  };

  return (
    <section id="use-cases" className="dash-t scroll-mt-20">
      <div className="px-5 pb-12 pt-24 sm:px-9 sm:pt-28">
        <SectionHeading
          eyebrow="Use cases"
          title="One dataset, every decision before you build"
          description="From the first spark of an idea to watching competitors after launch."
        />
      </div>

      <div
        ref={track}
        className="dash-t flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {CASES.map((c, i) => (
          <Reveal
            key={c.title}
            delay={(i % 3) * 0.08}
            className="group dash-r w-[82%] shrink-0 snap-start p-7 transition-colors duration-300 hover:bg-white sm:w-[45%] sm:p-9 lg:w-[30%]"
          >
            <div className="transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
              <GooeyOrb size={42} colors={c.colors} />
            </div>
            <h3 className="mt-6 text-[19px] tracking-[-0.01em]">{c.title}</h3>
            <p className="mt-2 text-[15.5px] leading-relaxed text-ink/60">{c.body}</p>
          </Reveal>
        ))}
      </div>

      <div className="dash-t flex justify-center gap-2 py-7">
        {[
          { dir: -1, icon: ArrowLeft, label: "Previous" },
          { dir: 1, icon: ArrowRight, label: "Next" },
        ].map((b) => (
          <button
            key={b.label}
            onClick={() => scroll(b.dir)}
            aria-label={b.label}
            className="grid size-10 place-items-center rounded-full border border-line bg-white transition-all hover:border-ink/30 active:scale-95"
          >
            <b.icon size={16} />
          </button>
        ))}
      </div>
    </section>
  );
}

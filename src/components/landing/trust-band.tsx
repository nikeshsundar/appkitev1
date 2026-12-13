"use client";

import { motion } from "motion/react";
import { CalendarPlus, Database, Eye, ShieldCheck, type LucideIcon } from "lucide-react";
import { useId } from "react";
import { FogReveal } from "@/components/ui/fog-reveal";
import { Reveal } from "@/components/ui/reveal";

const SEALS: { icon: LucideIcon; ring: string }[] = [
  { icon: CalendarPlus, ring: "DAILY SNAPSHOTS • DAILY SNAPSHOTS • " },
  { icon: Database, ring: "FULL HISTORY • FULL HISTORY • " },
  { icon: Eye, ring: "OBSERVABLE DATA • OBSERVABLE DATA • " },
  { icon: ShieldCheck, ring: "NO BLACK BOXES • NO BLACK BOXES • " },
];

/** Dark principles band: fog-reveal copy on the left, rotating seals on the right. */
export function TrustBand() {
  return (
    <section id="principles" className="dash-t bg-night px-7 py-20 text-white sm:px-12 sm:py-24">
      <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <Reveal>
            <h2 className="font-serif text-[40px] leading-[1.05] tracking-[-0.02em] sm:text-[52px]">
              Real data. <span className="italic text-white/60">Zero guesswork.</span>
            </h2>
          </Reveal>
          <FogReveal className="mt-7 max-w-xl">
            <p className="text-[17px] leading-relaxed text-white/80">
              We don&apos;t invent revenue numbers. Every insight is built from observable, verifiable
              App Store data (rankings, ratings, prices, release dates) collected every day and
              kept forever. When we add estimates, we&apos;ll show our working.
            </p>
          </FogReveal>
          <p className="mt-4 text-xs text-white/35">Move your cursor over the text to clear the fog.</p>
        </div>

        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
          {SEALS.map((s, i) => (
            <Seal key={s.ring} {...s} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Seal({ icon: Icon, ring, delay }: { icon: LucideIcon; ring: string; delay: number }) {
  const id = useId().replace(/:/g, "");
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay, type: "spring", stiffness: 200, damping: 18 }}
      className="group relative mx-auto grid size-[104px] place-items-center"
    >
      <motion.svg
        viewBox="0 0 100 100"
        className="absolute inset-0 size-full text-white/55 transition-colors group-hover:text-white"
        animate={{ rotate: 360 }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        aria-hidden
      >
        <defs>
          <path id={`ring-${id}`} d="M50,50 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" />
        </defs>
        <text fontSize="8.4" letterSpacing="1.2" fill="currentColor" fontWeight="500">
          <textPath href={`#ring-${id}`}>{ring}</textPath>
        </text>
      </motion.svg>
      <span className="grid size-12 place-items-center rounded-full border border-white/25 transition-colors group-hover:border-white/60 group-hover:bg-white/10">
        <Icon size={20} strokeWidth={1.6} />
      </span>
    </motion.div>
  );
}

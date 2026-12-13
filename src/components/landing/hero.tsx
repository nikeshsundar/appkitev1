"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { LAUNCH_VIDEO } from "@/lib/brand";
import { BlurText } from "@/components/ui/blur-text";
import { GooeyOrb } from "@/components/ui/gooey-orb";
import { Landscape } from "@/components/ui/landscape";
import { LaunchVideo, playLaunchVideo } from "./launch-video";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section id="top" className="relative overflow-x-clip pt-32 sm:pt-36">
      <Landscape className="absolute left-1/2 top-0 h-[880px] w-[max(100%,1400px)] -translate-x-1/2 sm:h-[960px]" />

      <div className="relative mx-auto max-w-[1200px] px-5 text-center">
        <h1 className="mx-auto max-w-4xl text-balance font-serif text-[46px] font-normal leading-[1.04] tracking-[-0.025em] text-ink sm:text-[68px] md:text-[78px]">
          <BlurText text="Find the next app" delay={0.1} />
          <br />
          <BlurText text="worth building." delay={0.5} className="italic" />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9, ease: EASE }}
          className="mx-auto mt-7 max-w-xl text-pretty text-[17px] leading-relaxed text-ink/70 sm:text-lg"
        >
          App Store intelligence for indie developers. Spot breakout iOS apps early, track
          rankings and ratings over time, and find the niches worth building in.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 1.1, ease: EASE }}
          className="mt-10 flex flex-col items-center gap-5"
        >
          <button
            onClick={playLaunchVideo}
            className="group flex items-center gap-3.5 rounded-full bg-white py-2 pl-2 pr-7 text-left shadow-[0_10px_40px_-12px_rgba(16,40,120,0.35),0_0_0_1px_rgba(0,0,0,0.05)] transition-transform duration-300 hover:scale-[1.03] active:scale-[0.99]"
          >
            <GooeyOrb size={44} />
            <span>
              <span className="block text-[16px] font-medium text-blue">{LAUNCH_VIDEO.label}</span>
              <span className="block text-[13px] text-muted">See it in action · {LAUNCH_VIDEO.duration}</span>
            </span>
          </button>
          <a
            href="#cta"
            className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-ink/75 transition-colors hover:text-ink"
          >
            Or join the waitlist for early access
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 1.2, ease: EASE }}
        className="relative mt-16 sm:mt-20"
      >
        <LaunchVideo />
      </motion.div>
    </section>
  );
}

"use client";

import { Play } from "lucide-react";
import { BlurText } from "@/components/ui/blur-text";
import { Landscape } from "@/components/ui/landscape";
import { Reveal } from "@/components/ui/reveal";
import { WaitlistForm } from "@/components/ui/waitlist-form";
import { LAUNCH_VIDEO } from "@/lib/brand";
import { playLaunchVideo } from "./launch-video";

export function FinalCTA() {
  return (
    <section id="cta" className="relative scroll-mt-20 overflow-x-clip pt-28 sm:pt-36">
      <Landscape variant="dusk" className="absolute left-1/2 top-0 h-full w-[max(100%,1400px)] -translate-x-1/2" />
      <div className="relative px-5 pb-56 text-center sm:pb-72">
        <h2 className="mx-auto max-w-3xl text-balance font-serif text-[44px] font-normal leading-[1.04] tracking-[-0.025em] sm:text-[68px]">
          <BlurText text="Your next app is" inView />
          {" "}
          <br />
          <BlurText text="already in the data." inView delay={0.35} className="italic" />
        </h2>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-md text-[17px] text-ink/70">
            Join the waitlist for early access and founding-member pricing.
          </p>
        </Reveal>
        <Reveal delay={0.3} className="mt-9 flex justify-center">
          <WaitlistForm />
        </Reveal>
        <Reveal delay={0.4}>
          <button
            onClick={playLaunchVideo}
            className="mt-6 inline-flex items-center gap-2 text-[15px] font-medium text-ink/75 transition-colors hover:text-ink"
          >
            <Play size={14} className="fill-current" /> {LAUNCH_VIDEO.label}
          </button>
        </Reveal>
      </div>
    </section>
  );
}

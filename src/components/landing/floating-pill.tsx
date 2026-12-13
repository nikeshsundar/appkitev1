"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { LAUNCH_VIDEO } from "@/lib/brand";
import { GooeyOrb } from "@/components/ui/gooey-orb";
import { playLaunchVideo } from "./launch-video";

/** Dark pill docked at the bottom of the screen once the hero has scrolled away. */
export function FloatingPill() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);

  useMotionValueEvent(scrollY, "change", (v) => {
    const cta = document.getElementById("cta");
    const nearEnd = cta ? v + window.innerHeight > cta.offsetTop + 200 : false;
    setShow(v > 1300 && !nearEnd);
  });

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          onClick={playLaunchVideo}
          initial={{ y: 90, opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 90, opacity: 0, scale: 0.9 }}
          transition={{ type: "spring", stiffness: 300, damping: 26 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="fixed bottom-5 left-1/2 z-50 flex items-center gap-3 whitespace-nowrap rounded-full bg-night py-2 pl-2 pr-6 text-left text-white shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)]"
          style={{ x: "-50%" }}
        >
          <GooeyOrb size={40} />
          <span>
            <span className="block text-[15px] font-medium">{LAUNCH_VIDEO.label}</span>
            <span className="block text-[12.5px] text-white/60">{LAUNCH_VIDEO.duration} product tour</span>
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

"use client";

import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "motion/react";
import { Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { BRAND, LAUNCH_VIDEO } from "@/lib/brand";
import { HeroDashboard } from "./hero-dashboard";

const PLAY_EVENT = "launch-video:play";

/** Call from any button to scroll to the launch video and start it with sound. */
export function playLaunchVideo() {
  document.getElementById("launch")?.scrollIntoView({ behavior: "smooth", block: "center" });
  window.dispatchEvent(new Event(PLAY_EVENT));
}

type Status = "loading" | "ready" | "missing";

/**
 * The launch video, framed front and center under the hero.
 * - Plays muted on loop as a preview; clicking plays it from the start with sound.
 * - Grows from a tilted card to full size as you scroll to it.
 * - If `public/launch-video.mp4` doesn't exist yet, shows the animated product preview instead.
 */
export function LaunchVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>("loading");
  const [withSound, setWithSound] = useState(false);

  const { scrollYProgress } = useScroll({ target: stageRef, offset: ["start end", "start 0.18"] });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.4 });
  const scale = useTransform(p, [0, 1], [0.86, 1]);
  const rotateX = useTransform(p, [0, 1], [16, 0]);
  const y = useTransform(p, [0, 1], [40, 0]);

  // Media events can fire before React hydrates, so also read the element's state directly.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.readyState >= 2) setStatus("ready");
    else if (v.error || v.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) setStatus("missing");
  }, []);

  useEffect(() => {
    const onPlay = () => {
      const v = videoRef.current;
      if (!v || status !== "ready") return;
      v.currentTime = 0;
      v.muted = false;
      v.loop = false;
      v.controls = true;
      void v.play();
      setWithSound(true);
    };
    window.addEventListener(PLAY_EVENT, onPlay);
    return () => window.removeEventListener(PLAY_EVENT, onPlay);
  }, [status]);

  return (
    <div id="launch" ref={stageRef} className="relative mx-auto max-w-[1100px] scroll-mt-28 px-4" style={{ perspective: 1600 }}>
      <motion.div style={{ scale, rotateX, y, transformOrigin: "50% 0%" }}>
        <div className="rounded-[30px] bg-white/55 p-2 shadow-[0_40px_120px_-30px_rgba(16,40,120,0.45),0_0_0_1px_rgba(255,255,255,0.7)_inset] ring-1 ring-black/[0.06] backdrop-blur-xl sm:p-2.5">
          <div
            className={clsx(
              "relative overflow-hidden rounded-[22px] bg-white ring-1 ring-black/[0.06]",
              status === "ready" && "aspect-video",
            )}
          >
            {status !== "ready" && (
              <div className="min-h-[420px] sm:min-h-[520px]">
                <HeroDashboard />
              </div>
            )}

            <video
              ref={videoRef}
              src={LAUNCH_VIDEO.src}
              aria-label={`${BRAND.name} launch video: product tour`}
              title={`${BRAND.name} launch video`}
              poster={LAUNCH_VIDEO.poster || undefined}
              muted
              loop
              playsInline
              autoPlay
              preload="auto"
              onLoadedData={() => setStatus("ready")}
              onError={() => setStatus("missing")}
              onEnded={() => setWithSound(false)}
              className={clsx(
                "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
                status === "ready" ? "opacity-100" : "pointer-events-none opacity-0",
              )}
            />

            <AnimatePresence>
              {status === "ready" && !withSound && (
                <motion.button
                  key="play"
                  onClick={playLaunchVideo}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  className="group absolute inset-0 grid place-items-center bg-gradient-to-t from-black/30 via-transparent to-transparent"
                  aria-label={LAUNCH_VIDEO.label}
                >
                  <span className="relative grid size-20 place-items-center sm:size-24">
                    <span className="absolute inset-0 animate-ping rounded-full bg-white/40 [animation-duration:2.2s]" />
                    <span className="relative grid size-full place-items-center rounded-full bg-white/90 shadow-2xl backdrop-blur transition-transform duration-300 group-hover:scale-110">
                      <Play size={30} className="ml-1 fill-blue text-blue" />
                    </span>
                  </span>
                  <span className="absolute bottom-5 left-5 rounded-full bg-black/45 px-3.5 py-1.5 text-sm font-medium text-white backdrop-blur">
                    {LAUNCH_VIDEO.label} · {LAUNCH_VIDEO.duration}
                  </span>
                </motion.button>
              )}
            </AnimatePresence>

            {status === "missing" && process.env.NODE_ENV === "development" && (
              <div className="absolute bottom-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-night px-3.5 py-1.5 text-xs text-white shadow-lg">
                Dev tip: put your video at <code className="font-mono text-sky">web/public{LAUNCH_VIDEO.src}</code>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

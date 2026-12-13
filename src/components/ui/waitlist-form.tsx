"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, CircleCheckBig } from "lucide-react";
import { useId, useState } from "react";
import clsx from "clsx";

type Status = "idle" | "loading" | "done" | "error";

/**
 * Waitlist email capture.
 * NOTE: there is no backend yet, so submitted emails are NOT saved anywhere.
 * Wire `submitEmail` to a real endpoint (a Next.js route handler, Supabase,
 * Loops, Resend, etc.) before launch.
 */
async function submitEmail(email: string) {
  await new Promise((r) => setTimeout(r, 900));
  return { ok: email.length > 0 };
}

export function WaitlistForm({ className, dark = false }: { className?: string; dark?: boolean }) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      return;
    }
    setStatus("loading");
    const res = await submitEmail(email);
    setStatus(res.ok ? "done" : "error");
  }

  return (
    <div className={clsx("w-full max-w-md", className)}>
      <AnimatePresence mode="wait" initial={false}>
        {status === "done" ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.96, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-3 rounded-full border border-mint/30 bg-white px-5 py-3.5 text-sm text-mint shadow-sm"
          >
            <motion.span
              initial={{ scale: 0, rotate: -45 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 15, delay: 0.1 }}
            >
              <CircleCheckBig size={18} />
            </motion.span>
            You&apos;re on the list. We&apos;ll email you when early access opens.
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={onSubmit}
            noValidate
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className={clsx(
              "group flex items-center gap-2 rounded-full border bg-white p-1.5 pl-5 shadow-[0_10px_40px_-14px_rgba(16,40,120,0.35)] transition-colors focus-within:border-blue/50",
              status === "error" ? "border-coral/60" : dark ? "border-white/20" : "border-line",
            )}
          >
            <label htmlFor={id} className="sr-only">
              Email address
            </label>
            <input
              id={id}
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status === "error") setStatus("idle");
              }}
              placeholder="you@indiestudio.com"
              className="min-w-0 flex-1 bg-transparent py-2.5 text-[15px] text-ink placeholder:text-ink/35 focus:outline-none"
            />
            <motion.button
              type="submit"
              whileTap={{ scale: 0.97 }}
              disabled={status === "loading"}
              className="relative inline-flex h-11 shrink-0 items-center gap-1.5 overflow-hidden rounded-full bg-blue px-5 text-sm font-medium text-white shadow-[0_6px_20px_-8px_rgba(10,82,227,0.8)] transition-colors hover:bg-[#0846c4] disabled:opacity-80"
            >
              <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-shine bg-gradient-to-r from-transparent via-white/35 to-transparent" />
              {status === "loading" ? (
                <span className="relative inline-flex items-center gap-2">
                  <span className="size-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Joining
                </span>
              ) : (
                <span className="relative inline-flex items-center gap-1.5">
                  Join the waitlist
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                </span>
              )}
            </motion.button>
          </motion.form>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {status === "error" && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-2 pl-5 text-xs text-coral"
          >
            Please enter a valid email address.
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

"use client";

import { motion } from "motion/react";
import clsx from "clsx";

/**
 * Letter-by-letter blur-in text.
 * Technique inspired by "Blur Text" from StackBits (stackbits.dev, © Samit Kapoor);
 * this is an independent implementation that keeps words together so lines wrap cleanly.
 */
type BlurTextProps = {
  text: string;
  className?: string;
  /** Seconds before the first letter starts */
  delay?: number;
  /** Seconds between letters */
  stagger?: number;
  /** Animate when scrolled into view instead of on page load */
  inView?: boolean;
};

export function BlurText({ text, className, delay = 0, stagger = 0.025, inView = false }: BlurTextProps) {
  const words = text.split(" ");
  let index = 0;

  const target = { opacity: 1, filter: "blur(0px)", y: 0 };

  return (
    <span className={clsx("inline", className)}>
      <span className="sr-only">{text}</span>
      {words.map((word, wi) => (
        <span key={wi} aria-hidden className="inline-block whitespace-nowrap">
          {Array.from(word).map((ch) => {
            const i = index++;
            return (
              <motion.span
                key={i}
                className="inline-block"
                initial={{ opacity: 0, filter: "blur(12px)", y: "0.25em" }}
                {...(inView
                  ? { whileInView: target, viewport: { once: true, margin: "-60px" } }
                  : { animate: target })}
                transition={{ duration: 0.6, delay: delay + i * stagger, ease: [0.22, 1, 0.36, 1] }}
              >
                {ch}
              </motion.span>
            );
          })}
          {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}

"use client";

import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { useState } from "react";
import { BRAND } from "@/lib/brand";
import { SectionHeading } from "@/components/ui/section-heading";

const FAQS = [
  {
    q: "Where does the data come from?",
    a: "We collect publicly available App Store data, including app metadata, chart rankings, rating counts and prices, and snapshot it daily. Over time this builds a historical dataset you can't get from a single look at the store.",
  },
  {
    q: "Do you show revenue and download estimates?",
    a: "Not yet, on purpose. Apple doesn't publish competitor revenue or downloads, and estimates are often far off. We focus on observable signals like rating velocity and rank movement. Estimates may come later, once we can make them reliable.",
  },
  {
    q: `How is ${BRAND.name} different from the big intelligence platforms?`,
    a: "They're built for enterprise teams with enterprise budgets. We're built for indie developers and small studios: a focused discovery workflow, simple pricing, and the questions you actually ask before building an app.",
  },
  {
    q: "Which stores and countries do you cover?",
    a: "We're starting with the iOS App Store, focused on the US storefront. More countries, and potentially Google Play, will follow based on what our users need most.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes. Plans are month-to-month or yearly, and you can cancel from your account at any time. The Free plan stays free.",
  },
  {
    q: "Will there be an API?",
    a: "Yes, it's on the roadmap for the Studio plan, so you can pipe app intelligence into your own tools, spreadsheets or AI agents.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="dash-t grid scroll-mt-20 gap-10 px-5 py-24 sm:px-9 sm:py-28 lg:grid-cols-[1fr_1.4fr]">
      <SectionHeading eyebrow="FAQ" title="Questions, answered" description="Can't find what you're looking for? Reply to any of our emails, it reaches the founders." />
      <div className="border-t border-line">
        {FAQS.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q} className="border-b border-line">
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 py-5 text-left"
              >
                <span className="text-[17px] tracking-[-0.01em]">{f.q}</span>
                <motion.span
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="grid size-8 shrink-0 place-items-center rounded-full border border-line bg-white"
                >
                  <Plus size={15} />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-xl pb-6 text-[15.5px] leading-relaxed text-ink/60">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}

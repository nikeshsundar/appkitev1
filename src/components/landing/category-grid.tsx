"use client";

import { motion } from "motion/react";
import {
  BookOpen,
  Camera,
  Dumbbell,
  Gamepad2,
  Grid3x3,
  Leaf,
  Music,
  Palette,
  Plane,
  Timer,
  Utensils,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

const CATEGORIES: { icon: LucideIcon; label: string }[] = [
  { icon: Dumbbell, label: "Health & Fitness" },
  { icon: Timer, label: "Productivity" },
  { icon: Wallet, label: "Finance" },
  { icon: BookOpen, label: "Education" },
  { icon: Camera, label: "Photo & Video" },
  { icon: Leaf, label: "Lifestyle" },
  { icon: Music, label: "Music" },
  { icon: Plane, label: "Travel" },
  { icon: Utensils, label: "Food & Drink" },
  { icon: Gamepad2, label: "Games" },
  { icon: Palette, label: "Graphics & Design" },
  { icon: Grid3x3, label: "Utilities" },
];

/** Hairline grid of App Store categories, in the spirit of a customer-logo wall. */
export function CategoryGrid() {
  return (
    <section className="relative pt-24 sm:pt-28">
      <Reveal>
        <p className="px-5 text-center text-[15px] text-ink/65">
          Tracking every corner of the App Store, every single day
        </p>
      </Reveal>
      <div className="dash-t mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
        {CATEGORIES.map((c, i) => (
          <motion.div
            key={c.label}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: (i % 6) * 0.06 + Math.floor(i / 6) * 0.15, duration: 0.6 }}
            className="spotlight group dash-b dash-r flex h-[92px] items-center justify-center gap-2.5 text-ink/40 transition-colors duration-300 hover:bg-white hover:text-blue [&:nth-child(2n)]:max-sm:border-r-0 sm:[&:nth-child(3n)]:max-lg:border-r-0 lg:[&:nth-child(6n)]:border-r-0"
          >
            <c.icon size={20} strokeWidth={1.75} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110" />
            <span className="text-[15px] font-medium tracking-tight">{c.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

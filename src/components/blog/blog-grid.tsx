"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import clsx from "clsx";
import type { PostCategory } from "@/content/blog/types";

type Item = { slug: string; category: PostCategory; card: React.ReactNode };

/**
 * Category filter over server-rendered post cards. The cards themselves are
 * rendered on the server (good for search engines); this only shows or hides them.
 */
export function BlogGrid({ items, categories }: { items: Item[]; categories: PostCategory[] }) {
  const [filter, setFilter] = useState<PostCategory | "All">("All");
  const visible = items.filter((i) => filter === "All" || i.category === filter);

  return (
    <>
      <div role="tablist" aria-label="Filter posts by topic" className="flex flex-wrap gap-2">
        {(["All", ...categories] as const).map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={filter === c}
            onClick={() => setFilter(c)}
            className={clsx(
              "relative rounded-full border px-4 py-1.5 text-sm transition-colors",
              filter === c ? "border-ink text-white" : "border-line bg-white text-ink/65 hover:text-ink",
            )}
          >
            {filter === c && (
              <motion.span layoutId="blog-filter" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
            )}
            <span className="relative font-medium">{c}</span>
          </button>
        ))}
      </div>

      <motion.div layout className="mt-8 grid gap-5 md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((i) => (
            <motion.div
              key={i.slug}
              layout
              initial={{ opacity: 0, scale: 0.96, filter: "blur(6px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.96, filter: "blur(6px)" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              {i.card}
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}

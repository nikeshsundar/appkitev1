"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";

type Heading = { id: string; text: string };

/** "On this page" list built from the article's h2 headings, highlighting the one being read. */
export function TableOfContents({ articleId }: { articleId: string }) {
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>(`#${articleId} h2[id]`)];
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads headings from the rendered article once
    setHeadings(els.map((el) => ({ id: el.id, text: el.textContent ?? "" })));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [articleId]);

  if (headings.length === 0) return null;

  return (
    <nav aria-label="On this page">
      <p className="eyebrow">On this page</p>
      <ul className="mt-4 space-y-1 border-l border-line">
        {headings.map((h) => (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              className={clsx(
                "-ml-px block border-l py-1.5 pl-4 text-[14px] leading-snug transition-colors",
                active === h.id ? "border-blue text-ink" : "border-transparent text-ink/50 hover:text-ink",
              )}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

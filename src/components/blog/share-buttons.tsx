"use client";

import { Check, Link2 } from "lucide-react";
import { useState } from "react";

/** Copy link + share to X / LinkedIn. Uses plain share URLs: no third-party scripts or trackers. */
export function ShareButtons({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: ignore */
    }
  }

  const btn =
    "inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-white px-3.5 text-[13px] font-medium text-ink/75 transition-colors hover:border-ink/25 hover:text-ink";

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" onClick={copy} className={btn} aria-live="polite">
        {copied ? <Check size={14} className="text-mint" /> : <Link2 size={14} />}
        {copied ? "Copied" : "Copy link"}
      </button>
      <a className={btn} target="_blank" rel="noopener noreferrer" href={`https://x.com/intent/post?url=${u}&text=${t}`}>
        Share on X
      </a>
      <a className={btn} target="_blank" rel="noopener noreferrer" href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`}>
        LinkedIn
      </a>
    </div>
  );
}

import type { ComponentType } from "react";

export type PostCategory = "Playbook" | "Signals" | "Pricing";

/** Abstract artwork drawn for the post's cover (see components/blog/post-cover.tsx). */
export type CoverArt = "bars" | "line" | "grid" | "dots" | "steps";

export type PostMeta = {
  /** URL part: /blog/<slug>. Changing it breaks existing links. */
  slug: string;
  title: string;
  /** Shorter title for search results, if `title` is over ~52 characters (the site name is added after it). */
  seoTitle?: string;
  /** One or two sentences. Used on cards, in search results and share previews (aim for 140-160 characters). */
  description: string;
  /** Publish date, YYYY-MM-DD */
  date: string;
  /** Last meaningful update, YYYY-MM-DD (optional) */
  updated?: string;
  readingMinutes: number;
  category: PostCategory;
  /** Search phrases this post targets; also written to the keywords meta tag. */
  keywords: string[];
  cover: CoverArt;
};

export type Post = { meta: PostMeta; Content: ComponentType };

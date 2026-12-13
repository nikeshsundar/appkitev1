import type { Post, PostCategory } from "./types";
import * as breakout from "./how-to-spot-breakout-ios-apps";
import * as velocity from "./rating-velocity-explained";
import * as niches from "./find-underserved-app-store-niches";
import * as pricing from "./subscription-vs-one-time-pricing-indie-apps";
import * as validate from "./validate-app-idea-weekend";

/**
 * To add a post: copy one of the post files in this folder, give it a new slug,
 * then add it to this list. Everything else (blog index, sitemap, RSS feed,
 * share image) picks it up automatically.
 */
const ALL: Post[] = [breakout, velocity, niches, pricing, validate].map((m) => ({ meta: m.meta, Content: m.default }));

/** Newest first. */
export const POSTS: Post[] = [...ALL].sort((a, b) => b.meta.date.localeCompare(a.meta.date));

export const CATEGORIES: PostCategory[] = ["Playbook", "Signals", "Pricing"];

export function getPost(slug: string): Post | undefined {
  return POSTS.find((p) => p.meta.slug === slug);
}

/** Same category first, then the most recent, never the post itself. */
export function relatedPosts(slug: string, count = 2): Post[] {
  const post = getPost(slug);
  const others = POSTS.filter((p) => p.meta.slug !== slug);
  if (!post) return others.slice(0, count);
  const same = others.filter((p) => p.meta.category === post.meta.category);
  const rest = others.filter((p) => p.meta.category !== post.meta.category);
  return [...same, ...rest].slice(0, count);
}

/** "Dec 8, 2026" */
export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export type { Post, PostMeta, PostCategory } from "./types";

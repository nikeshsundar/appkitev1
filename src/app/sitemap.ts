import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { POSTS } from "@/content/blog";

/** /sitemap.xml: tells search engines every page that exists. New posts are added automatically. */
export default function sitemap(): MetadataRoute.Sitemap {
  const latest = POSTS[0]?.meta.updated ?? POSTS[0]?.meta.date;
  return [
    { url: absoluteUrl("/"), lastModified: latest, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/blog"), lastModified: latest, changeFrequency: "weekly", priority: 0.8 },
    ...POSTS.map((p) => ({
      url: absoluteUrl(`/blog/${p.meta.slug}`),
      lastModified: p.meta.updated ?? p.meta.date,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}

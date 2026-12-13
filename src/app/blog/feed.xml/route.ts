import { BRAND } from "@/lib/brand";
import { absoluteUrl } from "@/lib/site";
import { POSTS } from "@/content/blog";

/** RSS feed at /blog/feed.xml, for feed readers and newsletter tools. Built once at build time. */
export function GET() {
  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const rfc822 = (iso: string) => new Date(`${iso}T09:00:00Z`).toUTCString();

  const items = POSTS.map((p) => {
    const url = absoluteUrl(`/blog/${p.meta.slug}`);
    return `    <item>
      <title>${esc(p.meta.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${esc(p.meta.description)}</description>
      <category>${p.meta.category}</category>
      <pubDate>${rfc822(p.meta.date)}</pubDate>
    </item>`;
  }).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(`${BRAND.name} blog`)}</title>
    <link>${absoluteUrl("/blog")}</link>
    <atom:link href="${absoluteUrl("/blog/feed.xml")}" rel="self" type="application/rss+xml" />
    <description>${esc("Practical guides for indie iOS developers on App Store research, niches and pricing.")}</description>
    <language>en</language>
    <lastBuildDate>${rfc822(POSTS[0].meta.updated ?? POSTS[0].meta.date)}</lastBuildDate>
${items}
  </channel>
</rss>`;

  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}

import type { Metadata } from "next";
import { BRAND } from "@/lib/brand";
import { absoluteUrl, jsonLd } from "@/lib/site";
import { CATEGORIES, POSTS } from "@/content/blog";
import { BlurText } from "@/components/ui/blur-text";
import { Reveal } from "@/components/ui/reveal";
import { WaitlistForm } from "@/components/ui/waitlist-form";
import { PostCard } from "@/components/blog/post-card";
import { BlogGrid } from "@/components/blog/blog-grid";

const DESCRIPTION =
  "Practical guides for indie iOS developers: spotting breakout apps, reading App Store signals, finding underserved niches and pricing your app.";

export const metadata: Metadata = {
  title: "Blog: App Store research for indie developers",
  description: DESCRIPTION,
  alternates: {
    canonical: "/blog",
    types: { "application/rss+xml": [{ url: "/blog/feed.xml", title: `${BRAND.name} blog` }] },
  },
  openGraph: {
    type: "website",
    url: "/blog",
    title: `${BRAND.name} blog: App Store research for indie developers`,
    description: DESCRIPTION,
  },
};

export default function BlogIndex() {
  const [featured, ...rest] = POSTS;

  const structured = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": absoluteUrl("/blog#blog"),
        name: `${BRAND.name} blog`,
        description: DESCRIPTION,
        url: absoluteUrl("/blog"),
        publisher: { "@id": absoluteUrl("/#organization") },
        blogPost: POSTS.map((p) => ({
          "@type": "BlogPosting",
          headline: p.meta.title,
          url: absoluteUrl(`/blog/${p.meta.slug}`),
          datePublished: p.meta.date,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blog") },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structured)} />

      <div className="mx-auto max-w-[1200px] px-5 pb-24 pt-32 sm:px-9 sm:pt-40">
        <header className="max-w-3xl">
          <Reveal>
            <p className="eyebrow">The {BRAND.name} blog</p>
          </Reveal>
          <h1 className="mt-5 text-balance font-serif text-[44px] font-normal leading-[1.05] tracking-[-0.025em] text-ink sm:text-[64px]">
            <BlurText text="Notes on building apps" delay={0.05} />{" "}
            <BlurText text="people actually want." delay={0.35} className="italic" />
          </h1>
          <Reveal delay={0.3}>
            <p className="mt-6 max-w-2xl text-pretty text-[17px] leading-relaxed text-ink/65 sm:text-lg">{DESCRIPTION}</p>
          </Reveal>
        </header>

        <Reveal delay={0.4} className="mt-14">
          <h2 className="eyebrow mb-4">Latest article</h2>
          <PostCard post={featured} featured />
        </Reveal>

        <section aria-labelledby="more-articles" className="mt-20">
          <h2 id="more-articles" className="mb-6 text-[28px] tracking-[-0.02em] text-ink">
            More articles
          </h2>
          <BlogGrid
            categories={CATEGORIES}
            items={rest.map((p) => ({ slug: p.meta.slug, category: p.meta.category, card: <PostCard post={p} /> }))}
          />
        </section>

        <Reveal className="mt-24">
          <div className="relative overflow-hidden rounded-[28px] bg-night px-7 py-12 text-white sm:px-12 sm:py-14">
            <div
              aria-hidden
              className="absolute -right-24 -top-24 size-[360px] rounded-full bg-[radial-gradient(circle,rgb(10_82_227/0.55),transparent_65%)]"
            />
            <div className="relative grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
              <div>
                <h2 className="text-balance font-serif text-[32px] leading-[1.1] tracking-[-0.02em] sm:text-[40px]">
                  Get new guides and early access
                </h2>
                <p className="mt-3 max-w-md text-[16px] leading-relaxed text-white/65">
                  Join the waitlist. We&apos;ll send the occasional guide and let you know when {BRAND.name} opens up.
                </p>
              </div>
              <WaitlistForm dark />
            </div>
          </div>
        </Reveal>
      </div>
    </>
  );
}

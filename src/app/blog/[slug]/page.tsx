import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { absoluteUrl, jsonLd } from "@/lib/site";
import { POSTS, formatDate, getPost, relatedPosts } from "@/content/blog";
import { BlurText } from "@/components/ui/blur-text";
import { Reveal } from "@/components/ui/reveal";
import { ShineButton } from "@/components/ui/buttons";
import { PostCover } from "@/components/blog/post-cover";
import { PostCard } from "@/components/blog/post-card";
import { TableOfContents } from "@/components/blog/toc";
import { ShareButtons } from "@/components/blog/share-buttons";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.meta.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const { meta } = post;
  const path = `/blog/${meta.slug}`;
  return {
    title: meta.seoTitle ?? meta.title,
    description: meta.description,
    keywords: meta.keywords,
    authors: [{ name: `${BRAND.name} Team` }],
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      title: meta.title,
      description: meta.description,
      publishedTime: meta.date,
      modifiedTime: meta.updated ?? meta.date,
      section: meta.category,
      tags: meta.keywords,
    },
    twitter: { card: "summary_large_image", title: meta.title, description: meta.description },
  };
}

export default async function BlogPost({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const { meta, Content } = post;
  const url = absoluteUrl(`/blog/${meta.slug}`);

  const structured = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: meta.title,
        description: meta.description,
        url,
        mainEntityOfPage: url,
        image: `${url}/opengraph-image`,
        datePublished: meta.date,
        dateModified: meta.updated ?? meta.date,
        articleSection: meta.category,
        keywords: meta.keywords.join(", "),
        inLanguage: "en",
        author: { "@type": "Organization", name: `${BRAND.name} Team`, url: absoluteUrl("/") },
        publisher: { "@id": absoluteUrl("/#organization") },
        isPartOf: { "@id": absoluteUrl("/blog#blog") },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blog") },
          { "@type": "ListItem", position: 3, name: meta.title, item: url },
        ],
      },
    ],
  };

  const related = relatedPosts(meta.slug, 2);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structured)} />

      <div className="mx-auto max-w-[1200px] px-5 pt-28 sm:px-9 sm:pt-36">
        {/* breadcrumb */}
        <Reveal y={8}>
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13.5px] text-ink/50">
            <Link href="/" className="hover:text-ink">
              Home
            </Link>
            <ChevronRight size={14} />
            <Link href="/blog" className="hover:text-ink">
              Blog
            </Link>
            <ChevronRight size={14} />
            <span className="text-ink/75">{meta.category}</span>
          </nav>
        </Reveal>

        <header className="mx-auto mt-10 max-w-3xl text-center">
          <Reveal y={10}>
            <div className="flex items-center justify-center gap-2.5 text-[13.5px] text-ink/55">
              <span className="rounded-full bg-white px-3 py-1 font-medium text-blue shadow-[0_0_0_1px_rgba(0,0,0,0.06)]">
                {meta.category}
              </span>
              <time dateTime={meta.date}>{formatDate(meta.date)}</time>
              <span aria-hidden>·</span>
              <span>{meta.readingMinutes} min read</span>
            </div>
          </Reveal>
          <h1 className="mt-6 text-balance font-serif text-[38px] font-normal leading-[1.08] tracking-[-0.025em] text-ink sm:text-[56px]">
            <BlurText text={meta.title} delay={0.1} stagger={0.008} />
          </h1>
          <Reveal delay={0.35}>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-[18px] leading-relaxed text-ink/65">{meta.description}</p>
            <p className="mt-6 text-[14px] text-ink/50">By the {BRAND.name} Team</p>
          </Reveal>
        </header>

        <Reveal delay={0.45} y={40} className="mt-12">
          <PostCover art={meta.cover} category={meta.category} fit="contain" className="aspect-[16/9] w-full rounded-[28px] border border-line sm:aspect-[16/7]" />
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_minmax(0,700px)_1fr]">
          <div className="hidden lg:block" />
          <article id="article" className="prose-blog min-w-0">
            <Content />

            <aside className="not-prose relative mt-14 overflow-hidden rounded-[24px] bg-night p-7 text-white sm:p-9">
              <div
                aria-hidden
                className="absolute -right-20 -top-20 size-[280px] rounded-full bg-[radial-gradient(circle,rgb(10_82_227/0.55),transparent_65%)]"
              />
              <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-serif text-[26px] leading-tight tracking-[-0.02em]">Try {BRAND.name} early</p>
                  <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-white/65">
                    Spot breakout apps and underserved niches with daily App Store data.
                  </p>
                </div>
                <ShineButton href="/#cta" className="shrink-0">
                  Join the waitlist
                </ShineButton>
              </div>
            </aside>

            <div className="not-prose mt-14 flex flex-col gap-5 border-t border-dashed border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
              <Link href="/blog" className="inline-flex items-center gap-1.5 text-[14.5px] font-medium text-ink/70 hover:text-ink">
                <ArrowLeft size={16} /> All articles
              </Link>
              <ShareButtons url={url} title={meta.title} />
            </div>
          </article>
          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <TableOfContents articleId="article" />
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section aria-labelledby="keep-reading" className="mx-auto mt-24 max-w-[1000px] pb-24">
            <h2 id="keep-reading" className="text-[28px] tracking-[-0.02em] text-ink">
              Keep reading
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {related.map((p, i) => (
                <Reveal key={p.meta.slug} delay={i * 0.08}>
                  <PostCard post={p} />
                </Reveal>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}

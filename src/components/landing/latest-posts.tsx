import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { POSTS } from "@/content/blog";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { PostCard } from "@/components/blog/post-card";

/** The three newest blog posts on the home page (also helps search engines find them). */
export function LatestPosts() {
  return (
    <section id="blog" aria-label="Latest from the blog" className="dash-t scroll-mt-20 px-5 py-24 sm:px-9 sm:py-28">
      <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeading
          eyebrow="From the blog"
          title="Guides for finding your next app"
          description="Practical playbooks on App Store research, niches and pricing, written for indie developers."
        />
        <Reveal delay={0.1}>
          <Link
            href="/blog"
            className="group inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-4 py-2 text-[14.5px] font-medium text-ink transition-colors hover:border-ink/25"
          >
            All articles
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Reveal>
      </div>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {POSTS.slice(0, 3).map((p, i) => (
          <Reveal key={p.meta.slug} delay={i * 0.08} className="h-full">
            <PostCard post={p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

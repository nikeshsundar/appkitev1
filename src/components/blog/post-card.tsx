import Link from "next/link";
import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";
import { formatDate, type Post } from "@/content/blog";
import { PostCover } from "./post-cover";

/** Card used on the blog index, the home page and "keep reading". */
export function PostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  const { meta } = post;
  return (
    <Link
      href={`/blog/${meta.slug}`}
      className={clsx(
        "group spotlight flex h-full flex-col overflow-hidden rounded-[22px] border border-line bg-white transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(16,24,64,0.35)]",
        featured && "lg:grid lg:grid-cols-[1.25fr_1fr]",
      )}
    >
      <div className={clsx("overflow-hidden", featured ? "aspect-[16/10] lg:aspect-auto lg:min-h-[380px]" : "aspect-[16/10]")}>
        <PostCover
          art={meta.cover}
          category={meta.category}
          className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        />
      </div>
      <div className={clsx("flex flex-1 flex-col", featured ? "p-7 sm:p-10 lg:justify-center" : "p-6 sm:p-7")}>
        <div className="flex items-center gap-2.5 text-[13px] text-ink/50">
          <span className="rounded-full bg-paper-2 px-2.5 py-0.5 font-medium text-ink/70">{meta.category}</span>
          <time dateTime={meta.date}>{formatDate(meta.date)}</time>
          <span aria-hidden>·</span>
          <span>{meta.readingMinutes} min read</span>
        </div>
        <h3
          className={clsx(
            "mt-4 tracking-[-0.02em] text-ink",
            featured ? "text-balance font-serif text-[30px] leading-[1.12] sm:text-[38px]" : "text-[21px] leading-snug",
          )}
        >
          {meta.title}
        </h3>
        <p className={clsx("mt-3 text-pretty leading-relaxed text-ink/60", featured ? "text-[16.5px]" : "line-clamp-3 text-[15px]")}>
          {meta.description}
        </p>
        <span className="mt-auto inline-flex items-center gap-1 pt-6 text-[14.5px] font-medium text-blue">
          Read article
          <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}

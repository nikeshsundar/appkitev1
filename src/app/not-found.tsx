import Link from "next/link";
import { Navbar } from "@/components/landing/navbar";
import { GhostButton, ShineButton } from "@/components/ui/buttons";

/** Shown for any URL that doesn't exist (search engines are told not to index it). */
export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main" className="relative grid min-h-[100svh] place-items-center overflow-hidden px-5">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_50%_30%,rgb(156_185_242/0.5),transparent_70%)]"
        />
        <div className="text-center">
          <p className="font-serif text-[120px] leading-none tracking-[-0.04em] text-ink/15 sm:text-[180px]">404</p>
          <h1 className="mt-2 font-serif text-[36px] tracking-[-0.02em] text-ink sm:text-[44px]">This page isn&apos;t on the charts</h1>
          <p className="mx-auto mt-4 max-w-md text-[17px] leading-relaxed text-ink/60">
            The link may be old or mistyped. Try the home page, or browse the{" "}
            <Link href="/blog" className="text-blue underline underline-offset-4">
              blog
            </Link>
            .
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <ShineButton href="/">Back to home</ShineButton>
            <GhostButton href="/blog">Read the blog</GhostButton>
          </div>
        </div>
      </main>
    </>
  );
}

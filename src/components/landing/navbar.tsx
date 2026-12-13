"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { GhostButton, ShineButton } from "@/components/ui/buttons";
import { Logo } from "./logo";

const LINKS = [
  { href: "/#product", label: "Product" },
  { href: "/#how", label: "How it works" },
  { href: "/#explore", label: "Explore" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
  { href: "/blog", label: "Blog" },
];

export function Navbar() {
  const { scrollY, scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [spy, setSpy] = useState<string | null>(null);
  const pathname = usePathname();
  const onHome = pathname === "/";
  const active = pathname.startsWith("/blog") ? "/blog" : onHome ? spy : null;

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 12));

  // Scroll-spy: highlight the link of the section crossing the middle of the screen.
  useEffect(() => {
    if (!onHome) return;
    const sections = LINKS.filter((l) => l.href.startsWith("/#"))
      .map((l) => document.getElementById(l.href.slice(2)))
      .filter(
      (el): el is HTMLElement => el !== null,
    );
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setSpy(`/#${e.target.id}`);
          else if (e.boundingClientRect.top > 0) {
            // Scrolled back up past the first section: nothing is active any more.
            setSpy((cur) => (cur === `/#${e.target.id}` && e.target === sections[0] ? null : cur));
          }
        }
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [onHome]);

  const pill = hovered ?? active;

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled ? "dash-b bg-paper/80 backdrop-blur-xl" : "border-b border-transparent",
      )}
    >
      <nav className="mx-auto grid h-16 max-w-[1200px] grid-cols-[1fr_auto_1fr] items-center px-5">
        <Logo />

        <ul className="hidden items-center lg:flex" onMouseLeave={() => setHovered(null)}>
          {LINKS.map((l) => (
            <li key={l.href} className="relative">
              <Link
                href={l.href}
                onMouseEnter={() => setHovered(l.href)}
                aria-current={active === l.href ? (l.href === "/blog" ? "page" : "location") : undefined}
                className="relative z-10 block px-3 py-1.5 text-sm text-ink transition-colors"
              >
                {l.label}
              </Link>
              {pill === l.href && (
                <motion.span
                  layoutId="nav-hover"
                  className="absolute inset-0 rounded-full bg-ink/[0.05]"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
            </li>
          ))}
        </ul>

        <div className="hidden items-center justify-end gap-2 lg:flex">
          <GhostButton href="/#cta" size="sm">
            Sign in
          </GhostButton>
          <ShineButton href="/#cta" size="sm">
            Join the waitlist
          </ShineButton>
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          className="col-start-3 grid size-9 place-items-center justify-self-end rounded-full border border-line bg-white lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={17} /> : <Menu size={17} />}
        </button>
      </nav>

      {/* Reading progress along the bottom edge of the bar */}
      <motion.div
        aria-hidden
        style={{ scaleX: scrollYProgress }}
        className={clsx(
          "absolute inset-x-0 -bottom-px h-[2px] origin-left bg-gradient-to-r from-sky via-blue to-blue transition-opacity duration-300",
          scrolled ? "opacity-100" : "opacity-0",
        )}
      />

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-dashed border-line bg-paper lg:hidden"
          >
            <div className="space-y-1 p-4">
              {LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-2.5 text-[15px] text-ink hover:bg-ink/5"
                >
                  {l.label}
                </Link>
              ))}
              <div className="grid grid-cols-2 gap-2 pt-2">
                <GhostButton href="/#cta">Sign in</GhostButton>
                <ShineButton href="/#cta">Join waitlist</ShineButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

import Link from "next/link";
import { BRAND } from "@/lib/brand";
import { Logo } from "./logo";

const COLUMNS = [
  { title: "Product", links: [["Overview", "/#product"], ["How it works", "/#how"], ["Explore", "/#explore"], ["Pricing", "/#pricing"]] },
  {
    title: "Guides",
    links: [
      ["Spot breakout apps", "/blog/how-to-spot-breakout-ios-apps"],
      ["Find a niche", "/blog/find-underserved-app-store-niches"],
      ["Price your app", "/blog/subscription-vs-one-time-pricing-indie-apps"],
      ["Validate an idea", "/blog/validate-app-idea-weekend"],
    ],
  },
  {
    title: "Resources",
    links: [
      ["Blog", "/blog"],
      ["Rating velocity", "/blog/rating-velocity-explained"],
      ["FAQ", "/#faq"],
      ["RSS feed", "/blog/feed.xml"],
    ],
  },
  // Add About, Contact, Privacy and Terms here once those pages exist (a privacy policy is needed before collecting emails).
  { title: "Company", links: [["Join the waitlist", "/#cta"], ["Use cases", "/#use-cases"], ["Principles", "/#principles"]] },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-9 pb-14 pt-6 md:grid-cols-[1.3fr_repeat(4,1fr)]">
        <div>
          <Logo size="lg" />
          <p className="mt-5 max-w-[220px] text-[15px] leading-relaxed text-ink/60">
            App Store intelligence for indie developers.
          </p>
        </div>
        {COLUMNS.map((c) => (
          <div key={c.title}>
            <p className="text-[15px] text-ink/45">{c.title}</p>
            <ul className="mt-4 space-y-2.5">
              {c.links.map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className="text-[15px] text-ink transition-colors hover:text-blue">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-3 px-9">
        <div className="dash-t flex flex-col justify-between gap-3 py-6 text-sm text-ink/50 sm:flex-row">
          <p>© 2026 {BRAND.name}</p>
          <p>Not affiliated with Apple Inc. App Store is a trademark of Apple Inc.</p>
        </div>
      </div>
      {/* giant wordmark */}
      <div aria-hidden className="pointer-events-none select-none">
        <p className="-mb-[0.24em] text-center font-serif text-[27vw] leading-none tracking-[-0.05em] text-ink/[0.045]">
          {BRAND.name}
        </p>
      </div>
    </footer>
  );
}

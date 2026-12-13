import type { Metadata } from "next";
import { BRAND } from "@/lib/brand";
import { FAQS } from "@/lib/faqs";
import { absoluteUrl, jsonLd } from "@/lib/site";
import { Navbar } from "@/components/landing/navbar";
import { Hero } from "@/components/landing/hero";
import { CategoryGrid } from "@/components/landing/category-grid";
import { Showcase } from "@/components/landing/showcase";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Explore } from "@/components/landing/explore";
import { TrustBand } from "@/components/landing/trust-band";
import { UseCases } from "@/components/landing/use-cases";
import { Pricing } from "@/components/landing/pricing";
import { FAQ } from "@/components/landing/faq";
import { FinalCTA } from "@/components/landing/final-cta";
import { Footer } from "@/components/landing/footer";
import { FloatingPill } from "@/components/landing/floating-pill";
import { LatestPosts } from "@/components/landing/latest-posts";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": [{ url: "/blog/feed.xml", title: `${BRAND.name} blog` }] },
  },
};

/** Structured data: who we are, the site, and the FAQ (can appear as rich results in search). */
const STRUCTURED = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": absoluteUrl("/#organization"),
      name: BRAND.name,
      url: absoluteUrl("/"),
      logo: absoluteUrl("/icon"),
      description: BRAND.description,
    },
    {
      "@type": "WebSite",
      "@id": absoluteUrl("/#website"),
      name: BRAND.name,
      url: absoluteUrl("/"),
      description: BRAND.description,
      publisher: { "@id": absoluteUrl("/#organization") },
      inLanguage: "en",
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(STRUCTURED)} />
      <Navbar />
      <main id="main">
        <Hero />
        {/* Everything below the hero sits in a dashed hairline frame */}
        <div className="dash-x mx-auto max-w-[1200px]">
          <CategoryGrid />
          <Showcase />
          <HowItWorks />
          <Explore />
          <TrustBand />
          <UseCases />
          <Pricing />
          <FAQ />
          <LatestPosts />
        </div>
        <FinalCTA />
      </main>
      <Footer />
      <FloatingPill />
    </>
  );
}

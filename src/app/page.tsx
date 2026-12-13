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

export default function Home() {
  return (
    <>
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
        </div>
        <FinalCTA />
      </main>
      <Footer />
      <FloatingPill />
    </>
  );
}

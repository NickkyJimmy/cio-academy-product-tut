import { FeaturesSection } from "@/components/sections/features-section";
import { CtaSection } from "@/components/sections/cta-section";
import { FaqSection } from "@/components/sections/faq-section";
import { HeroSection } from "@/components/sections/hero-section";
import { MarqueeSection } from "@/components/sections/marquee-section";
import { PricingSection } from "@/components/sections/pricing-section";
import { PlatformStorySection } from "@/components/sections/platform-story-section";
import { PowerfulFeaturesSection } from "@/components/sections/powerful-features-section";
import { SiteFooter } from "@/components/sections/site-footer";
import { SponsorsSection } from "@/components/sections/sponsors-section";
import { StatsSection } from "@/components/sections/stats-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";

export default function Home() {
  return (
    <div className="relative overflow-x-clip bg-background text-foreground">
      <main className="relative">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute top-10 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-secondary/20 blur-3xl" />
          <div className="absolute right-10 bottom-20 h-56 w-56 rounded-full bg-accent/20 blur-3xl" />
        </div>

        <HeroSection className="relative" />
        <StatsSection className="relative" />
        <SponsorsSection className="relative" />
        <PlatformStorySection className="relative" />
        <PowerfulFeaturesSection className="relative" />
        <MarqueeSection className="relative" />
        <FeaturesSection id="features" className="relative" />
        <PricingSection id="pricing" className="relative" />
        <TestimonialsSection className="relative" />
        <FaqSection id="faq" className="relative" />
        <CtaSection className="relative" />
      </main>
      <SiteFooter />
    </div>
  );
}

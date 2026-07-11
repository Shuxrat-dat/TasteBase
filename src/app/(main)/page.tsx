import { CtaSection } from "@/components/landing/cta-section";
import { FeatureHighlights } from "@/components/landing/feature-highlights";
import { FeaturedRecipes } from "@/components/landing/featured-recipes";
import { Hero } from "@/components/landing/hero";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedRecipes />
      <FeatureHighlights />
      <CtaSection />
    </>
  );
}

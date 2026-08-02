import { CategoryStrip } from "@/components/landing/category-strip";
import { CtaSection } from "@/components/landing/cta-section";
import { FeaturedRecipes } from "@/components/landing/featured-recipes";
import { Hero } from "@/components/landing/hero";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryStrip />
      <FeaturedRecipes />
      <CtaSection />
    </>
  );
}

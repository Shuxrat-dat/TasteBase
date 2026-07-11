import Link from "next/link";

import { FadeIn } from "@/components/shared/fade-in";
import { Button } from "@/components/ui/button";
import { RecipeGrid } from "@/features/recipes/components/recipe-grid";
import { getPopularRecipes } from "@/services/recipe.service";

export async function FeaturedRecipes() {
  const recipes = await getPopularRecipes(3).catch(() => []);

  if (recipes.length === 0) return null;

  return (
    <section className="container py-10">
      <FadeIn className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl font-bold tracking-tight">Выбор сообщества</h2>
          <p className="mt-2 text-muted-foreground">Рецепты, которые сохраняют чаще всего</p>
        </div>
        <Button variant="outline" asChild>
          <Link href="/recipes?sort=popular">Все популярные</Link>
        </Button>
      </FadeIn>

      <RecipeGrid recipes={recipes} />
    </section>
  );
}

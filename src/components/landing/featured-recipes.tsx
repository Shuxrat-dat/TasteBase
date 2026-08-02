import Link from "next/link";

import { Button } from "@/components/ui/button";
import { RecipeGrid } from "@/features/recipes/components/recipe-grid";
import { getPopularRecipes } from "@/services/recipe.service";

export async function FeaturedRecipes() {
  const recipes = await getPopularRecipes(6).catch(() => []);

  if (recipes.length === 0) return null;

  return (
    <section className="container py-14">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink">
            Часто сохраняют
          </h2>
          <p className="mt-2 text-muted-foreground">Популярные рецепты из каталога</p>
        </div>
        <Button variant="outline" asChild>
          <Link href="/recipes?sort=popular">Смотреть все</Link>
        </Button>
      </div>

      <RecipeGrid recipes={recipes} />
    </section>
  );
}

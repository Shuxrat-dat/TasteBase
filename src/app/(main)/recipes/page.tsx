import type { Metadata } from "next";
import { Suspense } from "react";

import { RecipeCatalog } from "@/features/recipes/components/recipe-catalog";
import { RecipeGridSkeleton } from "@/features/recipes/components/recipe-grid";

export const metadata: Metadata = {
  title: "Рецепты",
  description: "Каталог рецептов: ищите по названию, фильтруйте по категории и сложности.",
};

export default function RecipesPage() {
  return (
    <div className="container py-10">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold tracking-tight">Рецепты</h1>
        <p className="mt-1 text-muted-foreground">
          Найдите идею для следующего ужина — от быстрых завтраков до праздничных блюд
        </p>
      </div>

      {/* the catalog reads filters from the URL, so it needs a Suspense boundary */}
      <Suspense fallback={<RecipeGridSkeleton count={6} />}>
        <RecipeCatalog />
      </Suspense>
    </div>
  );
}

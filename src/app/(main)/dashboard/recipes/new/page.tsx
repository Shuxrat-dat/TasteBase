import type { Metadata } from "next";

import { RecipeForm } from "@/features/recipes/components/recipe-form";

export const metadata: Metadata = {
  title: "Новый рецепт",
};

export default function NewRecipePage() {
  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight">Новый рецепт</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Опишите блюдо так, чтобы его захотелось приготовить
        </p>
      </div>

      <RecipeForm />
    </div>
  );
}

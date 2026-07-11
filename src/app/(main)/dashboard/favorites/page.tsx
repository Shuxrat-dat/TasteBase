import { Heart } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { RecipeGrid } from "@/features/recipes/components/recipe-grid";
import { auth } from "@/lib/auth";
import { getFavoriteRecipes } from "@/services/recipe.service";

export const metadata: Metadata = {
  title: "Избранное",
};

export default async function FavoritesPage() {
  const session = await auth();
  if (!session) redirect("/login");

  const recipes = await getFavoriteRecipes(session.user.id);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight">Избранное</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Рецепты, которые вы сохранили на потом
        </p>
      </div>

      {recipes.length > 0 ? (
        <RecipeGrid recipes={recipes} />
      ) : (
        <EmptyState
          icon={Heart}
          title="В избранном пусто"
          description="Нажимайте на сердечко у рецепта, чтобы вернуться к нему позже"
          action={
            <Button asChild>
              <Link href="/recipes">Смотреть рецепты</Link>
            </Button>
          }
        />
      )}
    </div>
  );
}

import { BookOpenText, Plus } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { MyRecipeRow } from "@/features/dashboard/components/my-recipe-row";
import { auth } from "@/lib/auth";
import { getUserRecipes } from "@/services/recipe.service";
import { pluralize } from "@/utils/format";

export const metadata: Metadata = {
  title: "Мои рецепты",
};

export default async function MyRecipesPage() {
  const session = await auth();
  if (!session) redirect("/login");

  const recipes = await getUserRecipes(session.user.id);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight">Мои рецепты</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {recipes.length} {pluralize(recipes.length, ["рецепт", "рецепта", "рецептов"])}
          </p>
        </div>
        <Button asChild>
          <Link href="/dashboard/recipes/new">
            <Plus />
            Новый рецепт
          </Link>
        </Button>
      </div>

      {recipes.length > 0 ? (
        <div className="space-y-3">
          {recipes.map((recipe) => (
            <MyRecipeRow key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={BookOpenText}
          title="У вас пока нет рецептов"
          description="Поделитесь любимым блюдом — вдруг оно станет чьим-то ужином уже сегодня"
          action={
            <Button asChild>
              <Link href="/dashboard/recipes/new">Создать первый рецепт</Link>
            </Button>
          }
        />
      )}
    </div>
  );
}

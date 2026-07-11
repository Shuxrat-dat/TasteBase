import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import { RecipeForm } from "@/features/recipes/components/recipe-form";
import { auth } from "@/lib/auth";
import { getRecipeById } from "@/services/recipe.service";

export const metadata: Metadata = {
  title: "Редактирование рецепта",
};

type PageProps = { params: Promise<{ id: string }> };

export default async function EditRecipePage({ params }: PageProps) {
  const { id } = await params;

  const session = await auth();
  if (!session) redirect("/login");

  const recipe = await getRecipeById(id, session.user.id);
  if (!recipe) notFound();

  // only the author can edit their recipe
  if (recipe.author.id !== session.user.id) redirect("/dashboard/recipes");

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight">Редактирование</h1>
        <p className="mt-1 text-sm text-muted-foreground">{recipe.title}</p>
      </div>

      <RecipeForm recipe={recipe} />
    </div>
  );
}

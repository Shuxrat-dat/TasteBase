import { Clock, Pencil, UsersRound } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { CATEGORY_LABELS, DIFFICULTY_LABELS } from "@/constants";
import { FavoriteButton } from "@/features/recipes/components/favorite-button";
import { RecipeGrid } from "@/features/recipes/components/recipe-grid";
import { auth } from "@/lib/auth";
import { getRecipeById, getRelatedRecipes } from "@/services/recipe.service";
import { formatCookingTime, formatDate } from "@/utils/format";

type PageProps = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const recipe = await getRecipeById(id);

  if (!recipe) return { title: "Рецепт не найден" };

  return { title: recipe.title, description: recipe.description };
}

export default async function RecipePage({ params }: PageProps) {
  const { id } = await params;
  const session = await auth();

  const recipe = await getRecipeById(id, session?.user.id);
  if (!recipe) notFound();

  const related = await getRelatedRecipes(recipe.id, recipe.category).catch(() => []);
  const isOwner = session?.user.id === recipe.author.id;

  return (
    <article className="container max-w-4xl py-10">
      <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-muted">
        {recipe.imageUrl ? (
          <Image
            src={recipe.imageUrl}
            alt={recipe.title}
            fill
            priority
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-muted-foreground">
            Без фото
          </div>
        )}

        <div className="absolute left-4 top-4 flex gap-2">
          <Badge variant="soft">{CATEGORY_LABELS[recipe.category]}</Badge>
          <Badge variant="soft">{DIFFICULTY_LABELS[recipe.difficulty]}</Badge>
        </div>

        <FavoriteButton
          recipeId={recipe.id}
          favorited={recipe.isFavorited}
          count={recipe.favoritesCount}
          className="absolute right-4 top-4"
        />
      </div>

      <div className="mt-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {recipe.title}
          </h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">{recipe.description}</p>
        </div>

        {isOwner && (
          <Button variant="outline" asChild>
            <Link href={`/dashboard/recipes/${recipe.id}/edit`}>
              <Pencil />
              Редактировать
            </Link>
          </Button>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <Clock className="h-4 w-4" />
          {formatCookingTime(recipe.cookingTime)}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <UsersRound className="h-4 w-4" />
          {recipe.servings} порц.
        </span>
        <span>{formatDate(recipe.createdAt)}</span>
      </div>

      <Separator className="my-8" />

      <div className="grid gap-10 md:grid-cols-[280px_1fr]">
        <aside className="rounded-lg border bg-secondary/40 p-5">
          <h2 className="font-display text-lg font-semibold">Ингредиенты</h2>
          <ul className="mt-4 space-y-2.5">
            {recipe.ingredients.map((ingredient) => (
              <li key={ingredient} className="flex items-start gap-2.5 text-sm leading-relaxed">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                {ingredient}
              </li>
            ))}
          </ul>
        </aside>

        <section>
          <h2 className="font-display text-lg font-semibold">Приготовление</h2>
          <ol className="mt-4 space-y-5">
            {recipe.steps.map((step, index) => (
              <li key={index} className="flex gap-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-primary text-sm font-semibold text-primary-foreground">
                  {index + 1}
                </span>
                <p className="pt-0.5 text-sm leading-relaxed">{step}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <Separator className="my-8" />

      <div className="flex items-center gap-3">
        <Avatar>
          <AvatarImage src={recipe.author.avatarUrl ?? undefined} alt={recipe.author.name} />
          <AvatarFallback>{recipe.author.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <p className="text-sm font-medium">{recipe.author.name}</p>
          {recipe.author.bio ? (
            <p className="line-clamp-1 text-xs text-muted-foreground">{recipe.author.bio}</p>
          ) : (
            <p className="text-xs text-muted-foreground">Автор рецепта</p>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
            Ещё из раздела «{CATEGORY_LABELS[recipe.category]}»
          </h2>
          <div className="mt-6">
            <RecipeGrid recipes={related} />
          </div>
        </section>
      )}
    </article>
  );
}

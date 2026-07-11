import { ChefHat, Heart, Pencil } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CATEGORY_LABELS } from "@/constants";
import type { RecipeListItem } from "@/types";
import { formatDate } from "@/utils/format";

import { DeleteRecipeButton } from "./delete-recipe-button";

export function MyRecipeRow({ recipe }: { recipe: RecipeListItem }) {
  return (
    <div className="flex items-center gap-4 rounded-xl border bg-card p-3 transition-shadow hover:shadow-md">
      <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-muted">
        {recipe.imageUrl ? (
          <Image
            src={recipe.imageUrl}
            alt=""
            fill
            sizes="80px"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <ChefHat className="h-5 w-5 text-muted-foreground/40" />
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <Link
          href={`/recipes/${recipe.id}`}
          className="block truncate font-medium hover:text-primary"
        >
          {recipe.title}
        </Link>
        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
          <Badge variant="secondary" className="font-normal">
            {CATEGORY_LABELS[recipe.category]}
          </Badge>
          <span>{formatDate(recipe.createdAt)}</span>
          <span className="inline-flex items-center gap-1">
            <Heart className="h-3 w-3" />
            {recipe.favoritesCount}
          </span>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <Button variant="ghost" size="icon" asChild aria-label="Редактировать">
          <Link href={`/dashboard/recipes/${recipe.id}/edit`}>
            <Pencil className="text-muted-foreground" />
          </Link>
        </Button>
        <DeleteRecipeButton recipeId={recipe.id} recipeTitle={recipe.title} />
      </div>
    </div>
  );
}

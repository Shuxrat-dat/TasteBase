import { ChefHat, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { CATEGORY_LABELS, DIFFICULTY_LABELS } from "@/constants";
import type { RecipeListItem } from "@/types";
import { formatCookingTime } from "@/utils/format";

import { FavoriteButton } from "./favorite-button";

export function RecipeCard({ recipe }: { recipe: RecipeListItem }) {
  return (
    <Link
      href={`/recipes/${recipe.id}`}
      className="group relative flex flex-col overflow-hidden rounded-xl border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        {recipe.imageUrl ? (
          <Image
            src={recipe.imageUrl}
            alt={recipe.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <ChefHat className="h-10 w-10 text-muted-foreground/40" />
          </div>
        )}

        <Badge variant="glass" className="absolute left-3 top-3">
          {CATEGORY_LABELS[recipe.category]}
        </Badge>

        <FavoriteButton
          recipeId={recipe.id}
          favorited={recipe.isFavorited}
          count={recipe.favoritesCount}
          className="absolute right-3 top-3"
        />
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-display font-semibold leading-snug transition-colors group-hover:text-primary">
          {recipe.title}
        </h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">{recipe.description}</p>

        <div className="mt-auto flex items-center justify-between pt-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <Avatar className="h-6 w-6">
              <AvatarImage src={recipe.author.avatarUrl ?? undefined} alt={recipe.author.name} />
              <AvatarFallback className="text-[10px]">
                {recipe.author.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <span className="max-w-[120px] truncate">{recipe.author.name}</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {formatCookingTime(recipe.cookingTime)}
            </span>
            <span>{DIFFICULTY_LABELS[recipe.difficulty]}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

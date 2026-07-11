"use client";

import { Heart } from "lucide-react";

import { cn } from "@/lib/utils";

import { useFavorite } from "../hooks/use-favorite";

interface FavoriteButtonProps {
  recipeId: string;
  favorited: boolean;
  count: number;
  className?: string;
}

export function FavoriteButton({ recipeId, favorited, count, className }: FavoriteButtonProps) {
  const favorite = useFavorite(recipeId, { favorited, count });

  return (
    <button
      type="button"
      onClick={(event) => {
        // the button often lives inside a card link
        event.preventDefault();
        event.stopPropagation();
        favorite.toggle();
      }}
      disabled={favorite.isPending}
      aria-label={favorite.favorited ? "Убрать из избранного" : "Добавить в избранное"}
      className={cn(
        "glass inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-all hover:scale-105 active:scale-95",
        className
      )}
    >
      <Heart
        className={cn(
          "h-4 w-4 transition-colors",
          favorite.favorited ? "fill-rose-500 text-rose-500" : "text-muted-foreground"
        )}
      />
      {favorite.count > 0 && <span>{favorite.count}</span>}
    </button>
  );
}

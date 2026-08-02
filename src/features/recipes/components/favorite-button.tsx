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
        event.preventDefault();
        event.stopPropagation();
        favorite.toggle();
      }}
      disabled={favorite.isPending}
      aria-label={favorite.favorited ? "Убрать из избранного" : "Добавить в избранное"}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-background/90 px-3 py-1.5 text-sm font-medium shadow-sm backdrop-blur-sm transition-colors hover:bg-background",
        className
      )}
    >
      <Heart
        className={cn(
          "h-4 w-4",
          favorite.favorited ? "fill-primary text-primary" : "text-muted-foreground"
        )}
      />
      {favorite.count > 0 && <span>{favorite.count}</span>}
    </button>
  );
}

"use client";

import { SearchX } from "lucide-react";
import { useCallback } from "react";

import { EmptyState } from "@/components/shared/empty-state";
import { Pagination } from "@/components/shared/pagination";
import { Button } from "@/components/ui/button";
import { pluralize } from "@/utils/format";

import { useRecipeFilters } from "../hooks/use-recipe-filters";
import { useRecipes } from "../hooks/use-recipes";
import { RecipeFilters } from "./recipe-filters";
import { RecipeGrid, RecipeGridSkeleton } from "./recipe-grid";
import { SearchInput } from "./search-input";

export function RecipeCatalog() {
  const { filters, apply, reset, hasActiveFilters } = useRecipeFilters();
  const { data, isPending, isError, refetch } = useRecipes(filters);

  const handleSearch = useCallback((q: string) => apply({ q: q || undefined }), [apply]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput initialValue={filters.q} onSearch={handleSearch} />
        <RecipeFilters
          filters={filters}
          hasActiveFilters={hasActiveFilters}
          onApply={apply}
          onReset={reset}
        />
      </div>

      {isPending ? (
        <RecipeGridSkeleton count={6} />
      ) : isError ? (
        <EmptyState
          icon={SearchX}
          title="Не удалось загрузить рецепты"
          description="Проверьте соединение и попробуйте снова"
          action={<Button onClick={() => refetch()}>Повторить</Button>}
        />
      ) : data.items.length === 0 ? (
        <EmptyState
          icon={SearchX}
          title="Ничего не нашлось"
          description="Попробуйте изменить запрос или сбросить фильтры"
          action={
            hasActiveFilters ? (
              <Button variant="outline" onClick={reset}>
                Сбросить фильтры
              </Button>
            ) : undefined
          }
        />
      ) : (
        <>
          <p className="text-sm text-muted-foreground">
            {data.total} {pluralize(data.total, ["рецепт", "рецепта", "рецептов"])}
          </p>

          <RecipeGrid recipes={data.items} />

          <Pagination
            page={data.page}
            pages={data.pages}
            onChange={(page) => {
              apply({ page });
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        </>
      )}
    </div>
  );
}

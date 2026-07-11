"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useMemo } from "react";

import type { Category, Difficulty, RecipeFilters, SortOption } from "@/types";

const DEFAULTS: RecipeFilters = { page: 1, sort: "newest" };

/**
 * Keeps catalog filters in the URL so filtered views are shareable
 * and survive a page refresh.
 */
export function useRecipeFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const filters = useMemo<RecipeFilters>(
    () => ({
      page: Math.max(1, Number(searchParams.get("page")) || 1),
      q: searchParams.get("q") ?? undefined,
      category: (searchParams.get("category") as Category | null) ?? undefined,
      difficulty: (searchParams.get("difficulty") as Difficulty | null) ?? undefined,
      sort: (searchParams.get("sort") as SortOption | null) ?? "newest",
    }),
    [searchParams]
  );

  const apply = useCallback(
    (patch: Partial<RecipeFilters>) => {
      // any filter change resets pagination, explicit page change keeps the rest
      const next = { ...filters, ...patch, page: patch.page ?? 1 };
      const params = new URLSearchParams();

      if (next.page > 1) params.set("page", String(next.page));
      if (next.q) params.set("q", next.q);
      if (next.category) params.set("category", next.category);
      if (next.difficulty) params.set("difficulty", next.difficulty);
      if (next.sort !== "newest") params.set("sort", next.sort);

      const queryString = params.toString();
      router.replace(queryString ? `${pathname}?${queryString}` : pathname, { scroll: false });
    },
    [filters, pathname, router]
  );

  const reset = useCallback(() => {
    router.replace(pathname, { scroll: false });
  }, [pathname, router]);

  const hasActiveFilters =
    Boolean(filters.q || filters.category || filters.difficulty) || filters.sort !== DEFAULTS.sort;

  return { filters, apply, reset, hasActiveFilters };
}

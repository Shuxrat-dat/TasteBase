"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import type { RecipeFilters } from "@/types";

import { fetchRecipes } from "../api";

export function useRecipes(filters: RecipeFilters) {
  return useQuery({
    queryKey: ["recipes", filters],
    queryFn: () => fetchRecipes(filters),
    placeholderData: keepPreviousData,
  });
}

"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import {
  ApiError,
  createRecipeRequest,
  deleteRecipeRequest,
  updateRecipeRequest,
} from "../api";
import type { RecipeFormValues } from "../schemas";

const errorMessage = (error: unknown) =>
  error instanceof ApiError ? error.message : "Что-то пошло не так, попробуйте ещё раз";

export function useSaveRecipe(recipeId?: string) {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (values: RecipeFormValues) =>
      recipeId ? updateRecipeRequest(recipeId, values) : createRecipeRequest(values),
    onSuccess: (recipe) => {
      queryClient.invalidateQueries({ queryKey: ["recipes"] });
      toast.success(recipeId ? "Рецепт обновлён" : "Рецепт опубликован!");
      router.push(`/recipes/${recipe.id}`);
      router.refresh();
    },
    onError: (error) => toast.error(errorMessage(error)),
  });
}

export function useDeleteRecipe() {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteRecipeRequest,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["recipes"] });
      toast.success("Рецепт удалён");
      router.refresh();
    },
    onError: (error) => toast.error(errorMessage(error)),
  });
}

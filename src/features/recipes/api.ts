import type { Paginated, RecipeFilters, RecipeListItem } from "@/types";

import type { RecipeFormValues } from "./schemas";

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, init);

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new ApiError(body?.error ?? "Что-то пошло не так", response.status);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json();
}

const jsonInit = (method: string, body: unknown): RequestInit => ({
  method,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});

export function fetchRecipes(filters: RecipeFilters) {
  const params = new URLSearchParams({ page: String(filters.page), sort: filters.sort });

  if (filters.q) params.set("q", filters.q);
  if (filters.category) params.set("category", filters.category);
  if (filters.difficulty) params.set("difficulty", filters.difficulty);

  return request<Paginated<RecipeListItem>>(`/api/recipes?${params}`);
}

export function createRecipeRequest(values: RecipeFormValues) {
  return request<{ id: string }>("/api/recipes", jsonInit("POST", values));
}

export function updateRecipeRequest(id: string, values: RecipeFormValues) {
  return request<{ id: string }>(`/api/recipes/${id}`, jsonInit("PATCH", values));
}

export function deleteRecipeRequest(id: string) {
  return request<void>(`/api/recipes/${id}`, { method: "DELETE" });
}

export function toggleFavoriteRequest(id: string) {
  return request<{ favorited: boolean; count: number }>(`/api/recipes/${id}/favorite`, {
    method: "POST",
  });
}

export async function uploadImage(file: File) {
  const formData = new FormData();
  formData.append("file", file);

  return request<{ url: string }>("/api/upload", { method: "POST", body: formData });
}

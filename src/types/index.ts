import type { CATEGORY_LABELS, DIFFICULTY_LABELS, SORT_OPTIONS } from "@/constants";

export type Category = keyof typeof CATEGORY_LABELS;
export type Difficulty = keyof typeof DIFFICULTY_LABELS;
export type SortOption = (typeof SORT_OPTIONS)[number]["value"];

export interface RecipeAuthor {
  id: string;
  name: string;
  avatarUrl: string | null;
  bio?: string | null;
}

export interface RecipeListItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string | null;
  category: Category;
  difficulty: Difficulty;
  cookingTime: number;
  createdAt: string;
  author: RecipeAuthor;
  favoritesCount: number;
  isFavorited: boolean;
}

export interface RecipeDetails extends RecipeListItem {
  servings: number;
  ingredients: string[];
  steps: string[];
}

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  pages: number;
}

export interface RecipeFilters {
  page: number;
  q?: string;
  category?: Category;
  difficulty?: Difficulty;
  sort: SortOption;
}

export interface DashboardStats {
  recipesCount: number;
  favoritesReceived: number;
  favoritesGiven: number;
}

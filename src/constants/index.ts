export const APP_NAME = "Tastebase";
export const APP_DESCRIPTION =
  "Личная кулинарная книга: публикуйте рецепты, находите новые идеи и собирайте коллекцию любимых блюд.";

export const RECIPES_PER_PAGE = 9;

export const CATEGORY_LABELS = {
  BREAKFAST: "Завтраки",
  SOUPS: "Супы",
  SALADS: "Салаты",
  MAINS: "Основные блюда",
  BAKING: "Выпечка",
  DESSERTS: "Десерты",
  DRINKS: "Напитки",
  SNACKS: "Закуски",
} as const;

export const DIFFICULTY_LABELS = {
  EASY: "Легко",
  MEDIUM: "Средне",
  HARD: "Сложно",
} as const;

export const SORT_OPTIONS = [
  { value: "newest", label: "Сначала новые" },
  { value: "popular", label: "По популярности" },
] as const;

export const MAX_UPLOAD_SIZE = 4 * 1024 * 1024; // 4 MB

export const ALLOWED_IMAGE_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

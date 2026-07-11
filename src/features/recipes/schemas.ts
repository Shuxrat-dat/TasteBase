import { z } from "zod";

import { CATEGORY_LABELS, DIFFICULTY_LABELS } from "@/constants";
import type { Category, Difficulty } from "@/types";

const categoryValues = Object.keys(CATEGORY_LABELS) as [Category, ...Category[]];
const difficultyValues = Object.keys(DIFFICULTY_LABELS) as [Difficulty, ...Difficulty[]];

export const recipeQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  q: z.string().trim().max(100).optional(),
  category: z.enum(categoryValues).optional(),
  difficulty: z.enum(difficultyValues).optional(),
  sort: z.enum(["newest", "popular"]).default("newest"),
});

export const recipeFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Название должно быть не короче 3 символов")
    .max(80, "Название должно быть не длиннее 80 символов"),
  description: z
    .string()
    .trim()
    .min(10, "Расскажите о блюде чуть подробнее — минимум 10 символов")
    .max(300, "Описание должно быть не длиннее 300 символов"),
  category: z.enum(categoryValues, { message: "Выберите категорию" }),
  difficulty: z.enum(difficultyValues, { message: "Укажите сложность" }),
  cookingTime: z
    .number({ invalid_type_error: "Укажите время приготовления" })
    .int()
    .min(5, "Минимум 5 минут")
    .max(600, "Максимум 10 часов"),
  servings: z
    .number({ invalid_type_error: "Укажите количество порций" })
    .int()
    .min(1, "Минимум 1 порция")
    .max(12, "Максимум 12 порций"),
  imageUrl: z.string().max(500).nullable().optional(),
  ingredients: z
    .array(z.string().trim().min(1, "Заполните ингредиент или удалите строку"))
    .min(2, "Добавьте хотя бы два ингредиента")
    .max(30, "Слишком много ингредиентов"),
  steps: z
    .array(z.string().trim().min(1, "Опишите шаг или удалите его"))
    .min(2, "Опишите хотя бы два шага")
    .max(20, "Слишком много шагов"),
});

export type RecipeQuery = z.infer<typeof recipeQuerySchema>;
export type RecipeFormValues = z.infer<typeof recipeFormSchema>;

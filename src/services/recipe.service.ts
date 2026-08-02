import type { Prisma, Recipe } from "@prisma/client";

import { RECIPES_PER_PAGE } from "@/constants";
import type { RecipeFormValues, RecipeQuery } from "@/features/recipes/schemas";
import { prisma } from "@/lib/prisma";
import type { Paginated, RecipeDetails, RecipeListItem } from "@/types";

const listInclude = {
  author: { select: { id: true, name: true, avatarUrl: true, bio: true } },
  _count: { select: { favorites: true } },
} satisfies Prisma.RecipeInclude;

type RecipeRow = Prisma.RecipeGetPayload<{ include: typeof listInclude }> & {
  favorites?: { userId: string }[];
};

function toListItem(row: RecipeRow): RecipeListItem {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    imageUrl: row.imageUrl,
    category: row.category,
    difficulty: row.difficulty,
    cookingTime: row.cookingTime,
    createdAt: row.createdAt.toISOString(),
    author: row.author,
    favoritesCount: row._count.favorites,
    isFavorited: Boolean(row.favorites?.length),
  };
}

function buildInclude(viewerId?: string) {
  if (!viewerId) return listInclude;
  return {
    ...listInclude,
    favorites: { where: { userId: viewerId }, select: { userId: true } },
  };
}

export async function listRecipes(
  query: RecipeQuery,
  viewerId?: string
): Promise<Paginated<RecipeListItem>> {
  const where: Prisma.RecipeWhereInput = {
    ...(query.q && {
      OR: [
        { title: { contains: query.q, mode: "insensitive" } },
        { description: { contains: query.q, mode: "insensitive" } },
      ],
    }),
    ...(query.category && { category: query.category }),
    ...(query.difficulty && { difficulty: query.difficulty }),
  };

  const orderBy: Prisma.RecipeOrderByWithRelationInput =
    query.sort === "popular" ? { favorites: { _count: "desc" } } : { createdAt: "desc" };

  const [rows, total] = await prisma.$transaction([
    prisma.recipe.findMany({
      where,
      orderBy,
      include: buildInclude(viewerId),
      skip: (query.page - 1) * RECIPES_PER_PAGE,
      take: RECIPES_PER_PAGE,
    }),
    prisma.recipe.count({ where }),
  ]);

  return {
    items: rows.map(toListItem),
    total,
    page: query.page,
    pages: Math.max(1, Math.ceil(total / RECIPES_PER_PAGE)),
  };
}

export async function getRecipeById(
  id: string,
  viewerId?: string
): Promise<RecipeDetails | null> {
  const row = await prisma.recipe.findUnique({
    where: { id },
    include: buildInclude(viewerId),
  });

  if (!row) return null;

  return {
    ...toListItem(row),
    servings: row.servings,
    ingredients: row.ingredients,
    steps: row.steps,
  };
}

export async function getPopularRecipes(limit = 3): Promise<RecipeListItem[]> {
  const rows = await prisma.recipe.findMany({
    orderBy: { favorites: { _count: "desc" } },
    include: listInclude,
    take: limit,
  });

  return rows.map(toListItem);
}

export async function getRelatedRecipes(
  recipeId: string,
  category: Recipe["category"],
  limit = 3
): Promise<RecipeListItem[]> {
  const rows = await prisma.recipe.findMany({
    where: { category, id: { not: recipeId } },
    orderBy: { createdAt: "desc" },
    include: listInclude,
    take: limit,
  });

  return rows.map(toListItem);
}

export function createRecipe(authorId: string, data: RecipeFormValues): Promise<Recipe> {
  return prisma.recipe.create({
    data: { ...data, imageUrl: data.imageUrl ?? null, authorId },
  });
}

export function updateRecipe(id: string, data: Partial<RecipeFormValues>): Promise<Recipe> {
  return prisma.recipe.update({ where: { id }, data });
}

export function deleteRecipe(id: string) {
  return prisma.recipe.delete({ where: { id } });
}

export function findRecipeOwner(id: string) {
  return prisma.recipe.findUnique({
    where: { id },
    select: { authorId: true },
  });
}

export async function getUserRecipes(userId: string): Promise<RecipeListItem[]> {
  const rows = await prisma.recipe.findMany({
    where: { authorId: userId },
    orderBy: { createdAt: "desc" },
    include: buildInclude(userId),
  });

  return rows.map(toListItem);
}

export async function getFavoriteRecipes(userId: string): Promise<RecipeListItem[]> {
  const favorites = await prisma.favorite.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    include: { recipe: { include: buildInclude(userId) } },
  });

  return favorites.map((favorite) => toListItem(favorite.recipe));
}

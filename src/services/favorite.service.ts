import { prisma } from "@/lib/prisma";

interface ToggleResult {
  favorited: boolean;
  count: number;
}

export async function toggleFavorite(
  userId: string,
  recipeId: string
): Promise<ToggleResult | null> {
  const recipe = await prisma.recipe.findUnique({
    where: { id: recipeId },
    select: { id: true },
  });

  if (!recipe) return null;

  const key = { userId_recipeId: { userId, recipeId } };
  const existing = await prisma.favorite.findUnique({ where: key });

  if (existing) {
    await prisma.favorite.delete({ where: key });
  } else {
    await prisma.favorite.create({ data: { userId, recipeId } });
  }

  const count = await prisma.favorite.count({ where: { recipeId } });

  return { favorited: !existing, count };
}

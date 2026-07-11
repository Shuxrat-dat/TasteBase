import { prisma } from "@/lib/prisma";
import type { DashboardStats } from "@/types";

const publicUserSelect = {
  id: true,
  name: true,
  email: true,
  avatarUrl: true,
  bio: true,
  createdAt: true,
} as const;

export function getUserById(id: string) {
  return prisma.user.findUnique({
    where: { id },
    select: publicUserSelect,
  });
}

export function updateUserProfile(
  id: string,
  data: { name?: string; bio?: string | null; avatarUrl?: string | null }
) {
  return prisma.user.update({
    where: { id },
    data,
    select: publicUserSelect,
  });
}

export async function getDashboardStats(userId: string): Promise<DashboardStats> {
  const [recipesCount, favoritesReceived, favoritesGiven] = await prisma.$transaction([
    prisma.recipe.count({ where: { authorId: userId } }),
    prisma.favorite.count({ where: { recipe: { authorId: userId } } }),
    prisma.favorite.count({ where: { userId } }),
  ]);

  return { recipesCount, favoritesReceived, favoritesGiven };
}

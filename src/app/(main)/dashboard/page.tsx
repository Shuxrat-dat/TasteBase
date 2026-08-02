import { BookOpenText, Heart, Plus, Bookmark } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/features/dashboard/components/stat-card";
import { RecipeGrid } from "@/features/recipes/components/recipe-grid";
import { auth } from "@/lib/auth";
import { getUserRecipes } from "@/services/recipe.service";
import { getDashboardStats } from "@/services/user.service";

export const metadata: Metadata = {
  title: "Моя книга",
};

export default async function DashboardPage() {
  const session = await auth();
  if (!session) redirect("/login");

  const [stats, recipes] = await Promise.all([
    getDashboardStats(session.user.id),
    getUserRecipes(session.user.id),
  ]);

  const recent = recipes.slice(0, 3);
  const firstName = session.user.name?.split(" ")[0];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight">
            {firstName ? `${firstName}, ваша книга` : "Ваша книга"}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">Рецепты и статистика</p>
        </div>
        <Button asChild>
          <Link href="/dashboard/recipes/new">
            <Plus />
            Новый рецепт
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard icon={BookOpenText} label="Опубликовано" value={stats.recipesCount} />
        <StatCard icon={Bookmark} label="Сохранили ваши рецепты" value={stats.favoritesReceived} />
        <StatCard icon={Heart} label="В избранном" value={stats.favoritesGiven} />
      </div>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold">Недавние</h2>
          {recipes.length > 3 && (
            <Button variant="link" size="sm" asChild>
              <Link href="/dashboard/recipes">Все рецепты</Link>
            </Button>
          )}
        </div>

        {recent.length > 0 ? (
          <RecipeGrid recipes={recent} />
        ) : (
          <EmptyState
            icon={BookOpenText}
            title="Пока пусто"
            description="Добавьте первый рецепт — с фото, ингредиентами и шагами"
            action={
              <Button asChild>
                <Link href="/dashboard/recipes/new">Создать рецепт</Link>
              </Button>
            }
          />
        )}
      </section>
    </div>
  );
}

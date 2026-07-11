import { BookOpenText, Heart, Plus, Sparkles } from "lucide-react";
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
  title: "Личный кабинет",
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
          <h1 className="font-display text-2xl font-bold tracking-tight">
            Привет{firstName ? `, ${firstName}` : ""}!
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Вот что происходит с вашими рецептами
          </p>
        </div>
        <Button asChild>
          <Link href="/dashboard/recipes/new">
            <Plus />
            Новый рецепт
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard icon={BookOpenText} label="Опубликовано рецептов" value={stats.recipesCount} />
        <StatCard icon={Sparkles} label="Ваши рецепты сохранили" value={stats.favoritesReceived} />
        <StatCard icon={Heart} label="У вас в избранном" value={stats.favoritesGiven} />
      </div>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold">Последние рецепты</h2>
          {recipes.length > 3 && (
            <Button variant="link" size="sm" asChild>
              <Link href="/dashboard/recipes">Показать все</Link>
            </Button>
          )}
        </div>

        {recent.length > 0 ? (
          <RecipeGrid recipes={recent} />
        ) : (
          <EmptyState
            icon={BookOpenText}
            title="Пока пусто"
            description="Опубликуйте первый рецепт — это займёт пару минут"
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

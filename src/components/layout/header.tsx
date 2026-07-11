import { ChefHat } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { auth } from "@/lib/auth";
import { getUserById } from "@/services/user.service";

import { ThemeToggle } from "./theme-toggle";
import { UserNav } from "./user-nav";

export async function Header() {
  const session = await auth();
  // avatar can change in settings, so we read the user fresh instead of trusting the JWT
  const user = session ? await getUserById(session.user.id) : null;

  return (
    <header className="glass sticky top-0 z-40 border-x-0 border-t-0">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-display text-lg font-bold">
          <ChefHat className="h-5 w-5 text-primary" />
          Taste<span className="text-primary">base</span>
        </Link>

        <nav className="absolute left-1/2 hidden -translate-x-1/2 md:block">
          <Link
            href="/recipes"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Рецепты
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          {user ? (
            <UserNav user={user} />
          ) : (
            <>
              <Button variant="ghost" size="sm" asChild className="hidden sm:inline-flex">
                <Link href="/login">Войти</Link>
              </Button>
              <Button size="sm" asChild>
                <Link href="/register">Регистрация</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

import Link from "next/link";

import { Button } from "@/components/ui/button";
import { APP_NAME } from "@/constants";
import { auth } from "@/lib/auth";
import { getUserById } from "@/services/user.service";

import { ThemeToggle } from "./theme-toggle";
import { UserNav } from "./user-nav";

export async function Header() {
  const session = await auth();
  const user = session ? await getUserById(session.user.id) : null;

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
      <div className="container flex h-14 items-center justify-between">
        <Link href="/" className="font-display text-xl font-semibold tracking-tight text-ink">
          {APP_NAME}
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link
            href="/recipes"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Рецепты
          </Link>
          {user && (
            <Link
              href="/dashboard"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Моя книга
            </Link>
          )}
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

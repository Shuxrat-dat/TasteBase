import { ChefHat } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t py-8">
      <div className="container flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <ChefHat className="h-4 w-4" />
          <span>
            Tastebase, {new Date().getFullYear()}. Учебный pet-проект — не для коммерческого
            использования.
          </span>
        </div>

        <nav className="flex items-center gap-6 text-sm text-muted-foreground">
          <Link href="/recipes" className="transition-colors hover:text-foreground">
            Рецепты
          </Link>
          <Link href="/register" className="transition-colors hover:text-foreground">
            Регистрация
          </Link>
        </nav>
      </div>
    </footer>
  );
}

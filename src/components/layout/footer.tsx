import Link from "next/link";

import { APP_NAME } from "@/constants";

export function Footer() {
  return (
    <footer className="border-t">
      <div className="container flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} {APP_NAME}
        </p>
        <nav className="flex items-center gap-5 text-sm text-muted-foreground">
          <Link href="/recipes" className="hover:text-foreground">
            Рецепты
          </Link>
          <Link href="/login" className="hover:text-foreground">
            Войти
          </Link>
          <Link href="/register" className="hover:text-foreground">
            Регистрация
          </Link>
        </nav>
      </div>
    </footer>
  );
}

import { UtensilsCrossed } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <UtensilsCrossed className="h-12 w-12 text-muted-foreground/50" />
      <h1 className="mt-6 font-display text-4xl font-bold">404</h1>
      <p className="mt-2 max-w-sm text-muted-foreground">
        Такой страницы нет — возможно, рецепт удалили или ссылка устарела.
      </p>
      <Button asChild className="mt-8">
        <Link href="/">На главную</Link>
      </Button>
    </div>
  );
}

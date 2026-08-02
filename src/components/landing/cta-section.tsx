import Link from "next/link";

import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="border-t bg-secondary/50">
      <div className="container flex flex-col items-start justify-between gap-6 py-14 sm:flex-row sm:items-center">
        <div className="max-w-lg">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Есть блюдо, которое всегда просят повторить?
          </h2>
          <p className="mt-2 text-muted-foreground">
            Запишите рецепт с фото и шагами — он останется в вашей книге и будет виден другим.
          </p>
        </div>
        <Button size="lg" asChild>
          <Link href="/register">Создать аккаунт</Link>
        </Button>
      </div>
    </section>
  );
}

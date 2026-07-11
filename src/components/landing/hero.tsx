import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

import { FadeIn } from "@/components/shared/fade-in";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* background gradient blobs */}
      <div
        aria-hidden
        className="absolute -top-40 left-1/2 h-[480px] w-[480px] -translate-x-[80%] rounded-full bg-orange-400/25 blur-3xl dark:bg-orange-500/15"
      />
      <div
        aria-hidden
        className="absolute -top-20 left-1/2 h-[400px] w-[400px] translate-x-[10%] rounded-full bg-rose-400/20 blur-3xl dark:bg-rose-500/10"
      />

      <div className="container relative flex flex-col items-center py-24 text-center sm:py-32">
        <FadeIn>
          <div className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm">
            <Sparkles className="h-4 w-4 text-primary" />
            Открытая кулинарная книга
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h1 className="max-w-3xl font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
            Готовьте то, что <span className="text-gradient">любите</span>
          </h1>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Публикуйте свои рецепты, находите новые идеи и собирайте коллекцию блюд, к которым
            хочется возвращаться.
          </p>
        </FadeIn>

        <FadeIn delay={0.3} className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button size="lg" asChild>
            <Link href="/recipes">
              Смотреть рецепты
              <ArrowRight />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/register">Начать бесплатно</Link>
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}

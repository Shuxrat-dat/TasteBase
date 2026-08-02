import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { APP_NAME } from "@/constants";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=2000&q=80";

export function Hero() {
  return (
    <section className="relative isolate min-h-[78vh] overflow-hidden text-white">
      <Image
        src={HERO_IMAGE}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/55 to-ink/35" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,transparent_0%,rgba(0,0,0,0.35)_100%)]" />

      <div className="container relative flex min-h-[78vh] flex-col justify-end pb-14 pt-28 sm:pb-20">
        <p className="animate-fade-up font-display text-5xl font-semibold tracking-tight sm:text-7xl">
          {APP_NAME}
        </p>
        <h1 className="animate-fade-up mt-4 max-w-xl text-xl font-medium leading-snug text-white/95 sm:text-2xl [animation-delay:80ms]">
          Рецепты, которые готовят дома — и записывают, чтобы не забыть
        </h1>
        <p className="animate-fade-up mt-3 max-w-md text-sm leading-relaxed text-white/70 sm:text-base [animation-delay:140ms]">
          Публикуйте свои блюда, листайте каталог и собирайте избранное в одном месте.
        </p>
        <div className="animate-fade-up mt-8 flex flex-wrap gap-3 [animation-delay:200ms]">
          <Button size="lg" asChild className="bg-primary hover:bg-primary/90">
            <Link href="/recipes">К рецептам</Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            asChild
            className="border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white"
          >
            <Link href="/register">Завести книгу</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

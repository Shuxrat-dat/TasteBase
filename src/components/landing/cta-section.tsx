import Link from "next/link";

import { FadeIn } from "@/components/shared/fade-in";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="container pb-24 pt-10">
      <FadeIn>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-orange-500 via-orange-500 to-rose-500 px-8 py-16 text-center text-white shadow-2xl">
          <div
            aria-hidden
            className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl"
          />
          <div
            aria-hidden
            className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-white/10 blur-2xl"
          />

          <h2 className="relative font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Ваш первый рецепт ждёт
          </h2>
          <p className="relative mx-auto mt-4 max-w-md text-white/85">
            Регистрация занимает меньше минуты. Поделитесь блюдом, которое у вас просят
            приготовить снова и снова.
          </p>
          <Button
            size="lg"
            variant="secondary"
            asChild
            className="relative mt-8 bg-white text-orange-600 hover:bg-white/90"
          >
            <Link href="/register">Создать аккаунт</Link>
          </Button>
        </div>
      </FadeIn>
    </section>
  );
}

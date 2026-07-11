import { BookOpenText, Heart, MoonStar, Search } from "lucide-react";

import { FadeIn } from "@/components/shared/fade-in";

const features = [
  {
    icon: Search,
    title: "Поиск, который понимает",
    description:
      "Мгновенный поиск по названию и описанию плюс фильтры по категории, сложности и популярности.",
  },
  {
    icon: BookOpenText,
    title: "Личная кулинарная книга",
    description:
      "Публикуйте рецепты с фото, ингредиентами и пошаговыми инструкциями. Редактируйте в любой момент.",
  },
  {
    icon: Heart,
    title: "Избранное в один клик",
    description:
      "Понравился рецепт — нажмите на сердечко. Вся коллекция ждёт вас в личном кабинете.",
  },
  {
    icon: MoonStar,
    title: "Красиво в любое время суток",
    description:
      "Аккуратная тёмная тема, плавные анимации и интерфейс, который не мешает главному — еде.",
  },
];

export function FeatureHighlights() {
  return (
    <section className="container py-20">
      <FadeIn className="mx-auto max-w-lg text-center">
        <h2 className="font-display text-3xl font-bold tracking-tight">
          Всё для домашней кухни
        </h2>
        <p className="mt-3 text-muted-foreground">
          Никаких лишних кнопок — только то, что действительно нужно, когда готовишь.
        </p>
      </FadeIn>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {features.map((feature, index) => (
          <FadeIn key={feature.title} delay={index * 0.08}>
            <div className="glass group h-full rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                <feature.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-display text-lg font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

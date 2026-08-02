import Link from "next/link";

import { CATEGORY_LABELS, CATEGORY_ORDER } from "@/constants";

export function CategoryStrip() {
  return (
    <section className="border-b bg-paper/80">
      <div className="container py-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
            По разделам
          </h2>
          <Link
            href="/recipes"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Весь каталог →
          </Link>
        </div>
        <ul className="mt-5 flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {CATEGORY_ORDER.map((key) => (
            <li key={key} className="shrink-0">
              <Link
                href={`/recipes?category=${key}`}
                className="inline-flex rounded-md border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-accent"
              >
                {CATEGORY_LABELS[key]}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

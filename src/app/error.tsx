"use client";

import { TriangleAlert } from "lucide-react";
import { useEffect } from "react";

import { Button } from "@/components/ui/button";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <TriangleAlert className="h-12 w-12 text-destructive/60" />
      <h1 className="mt-6 font-display text-2xl font-bold">Что-то пошло не так</h1>
      <p className="mt-2 max-w-sm text-muted-foreground">
        Мы уже знаем об ошибке. Попробуйте обновить страницу — обычно это помогает.
      </p>
      <Button onClick={reset} className="mt-8">
        Попробовать снова
      </Button>
    </div>
  );
}

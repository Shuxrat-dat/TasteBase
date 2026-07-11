import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { LoginForm } from "@/features/auth/components/login-form";

export const metadata: Metadata = {
  title: "Вход",
};

export default function LoginPage() {
  return (
    <>
      <div className="mb-6 space-y-1">
        <h1 className="font-display text-xl font-semibold">С возвращением</h1>
        <p className="text-sm text-muted-foreground">Войдите, чтобы продолжить готовить</p>
      </div>

      {/* useSearchParams inside the form requires a Suspense boundary */}
      <Suspense>
        <LoginForm />
      </Suspense>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Ещё нет аккаунта?{" "}
        <Link href="/register" className="font-medium text-primary hover:underline">
          Зарегистрироваться
        </Link>
      </p>
    </>
  );
}

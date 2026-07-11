import type { Metadata } from "next";
import Link from "next/link";

import { RegisterForm } from "@/features/auth/components/register-form";

export const metadata: Metadata = {
  title: "Регистрация",
};

export default function RegisterPage() {
  return (
    <>
      <div className="mb-6 space-y-1">
        <h1 className="font-display text-xl font-semibold">Создать аккаунт</h1>
        <p className="text-sm text-muted-foreground">
          Бесплатно и займёт меньше минуты
        </p>
      </div>

      <RegisterForm />

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Уже есть аккаунт?{" "}
        <Link href="/login" className="font-medium text-primary hover:underline">
          Войти
        </Link>
      </p>
    </>
  );
}

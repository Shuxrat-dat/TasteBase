import { NextResponse } from "next/server";
import { ZodError } from "zod";

export function jsonError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

export const unauthorized = () => jsonError("Требуется авторизация", 401);

export const forbidden = () => jsonError("Нет доступа", 403);

export const notFound = (message = "Не найдено") => jsonError(message, 404);

/**
 * Common catch-all for route handlers: Zod issues become 400,
 * everything else is logged and hidden behind a generic 500.
 */
export function handleRouteError(error: unknown) {
  if (error instanceof ZodError) {
    const first = error.issues[0];
    return jsonError(first?.message ?? "Некорректные данные", 400);
  }

  console.error("[api]", error);
  return jsonError("Внутренняя ошибка сервера", 500);
}

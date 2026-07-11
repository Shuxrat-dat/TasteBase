import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Введите корректный email"),
  password: z.string().min(8, "Пароль должен быть не короче 8 символов"),
});

export const registerSchema = loginSchema.extend({
  name: z
    .string()
    .min(2, "Имя должно быть не короче 2 символов")
    .max(50, "Имя должно быть не длиннее 50 символов"),
});

export type LoginValues = z.infer<typeof loginSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;

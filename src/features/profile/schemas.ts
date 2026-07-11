import { z } from "zod";

export const profileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Имя должно быть не короче 2 символов")
    .max(50, "Имя должно быть не длиннее 50 символов"),
  bio: z.string().trim().max(200, "О себе — не длиннее 200 символов").optional(),
  avatarUrl: z.string().max(500).nullable().optional(),
});

export type ProfileValues = z.infer<typeof profileSchema>;

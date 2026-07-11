"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import type { ProfileValues } from "../schemas";

async function updateProfileRequest(values: ProfileValues) {
  const response = await fetch("/api/profile", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
  });

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(body?.error ?? "Не удалось сохранить профиль");
  }

  return response.json();
}

export function useUpdateProfile() {
  const router = useRouter();

  return useMutation({
    mutationFn: updateProfileRequest,
    onSuccess: () => {
      toast.success("Профиль обновлён");
      router.refresh();
    },
    onError: (error) => toast.error(error.message),
  });
}

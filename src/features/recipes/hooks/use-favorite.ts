"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { ApiError, toggleFavoriteRequest } from "../api";

interface FavoriteState {
  favorited: boolean;
  count: number;
}

export function useFavorite(recipeId: string, initial: FavoriteState) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [state, setState] = useState(initial);

  // keep local state in sync when fresh data arrives from the server
  useEffect(() => {
    setState(initial);
  }, [initial.favorited, initial.count]); // eslint-disable-line react-hooks/exhaustive-deps

  const flip = (current: FavoriteState): FavoriteState => ({
    favorited: !current.favorited,
    count: current.count + (current.favorited ? -1 : 1),
  });

  const mutation = useMutation({
    mutationFn: () => toggleFavoriteRequest(recipeId),
    onMutate: () => setState(flip),
    onSuccess: (data) => {
      setState(data);
      queryClient.invalidateQueries({ queryKey: ["recipes"] });
    },
    onError: (error) => {
      setState(flip); // rollback the optimistic update

      if (error instanceof ApiError && error.status === 401) {
        toast("Войдите, чтобы сохранять рецепты", {
          action: { label: "Войти", onClick: () => router.push("/login") },
        });
      } else {
        toast.error("Не удалось обновить избранное");
      }
    },
  });

  return {
    favorited: state.favorited,
    count: state.count,
    toggle: () => mutation.mutate(),
    isPending: mutation.isPending,
  };
}

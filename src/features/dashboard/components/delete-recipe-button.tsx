"use client";

import { Trash2 } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useDeleteRecipe } from "@/features/recipes/hooks/use-recipe-mutations";

interface DeleteRecipeButtonProps {
  recipeId: string;
  recipeTitle: string;
}

export function DeleteRecipeButton({ recipeId, recipeTitle }: DeleteRecipeButtonProps) {
  const [open, setOpen] = useState(false);
  const deleteRecipe = useDeleteRecipe();

  const handleConfirm = () => {
    deleteRecipe.mutate(recipeId, {
      onSuccess: () => setOpen(false),
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Удалить рецепт">
          <Trash2 className="text-muted-foreground transition-colors hover:text-destructive" />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Удалить рецепт?</DialogTitle>
          <DialogDescription>
            «{recipeTitle}» будет удалён навсегда вместе со всеми отметками избранного. Это
            действие нельзя отменить.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={() => setOpen(false)}>
            Отмена
          </Button>
          <Button variant="destructive" onClick={handleConfirm} disabled={deleteRecipe.isPending}>
            {deleteRecipe.isPending ? "Удаляем..." : "Удалить"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

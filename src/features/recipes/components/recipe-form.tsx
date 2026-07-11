"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CATEGORY_LABELS, DIFFICULTY_LABELS } from "@/constants";
import type { RecipeDetails } from "@/types";

import { useSaveRecipe } from "../hooks/use-recipe-mutations";
import { recipeFormSchema } from "../schemas";
import { DynamicListField } from "./dynamic-list-field";
import { ImageUpload } from "./image-upload";

// useFieldArray works with object arrays, so the form wraps each line in { value }
const listItem = (message: string) =>
  z.array(z.object({ value: z.string().trim().min(1, message) }));

const formSchema = recipeFormSchema.extend({
  ingredients: listItem("Заполните ингредиент или удалите строку").min(
    2,
    "Добавьте хотя бы два ингредиента"
  ),
  steps: listItem("Опишите шаг или удалите его").min(2, "Опишите хотя бы два шага"),
});

export type RecipeFormInput = z.infer<typeof formSchema>;

const toLines = (values: { value: string }[]) => values.map((item) => item.value);

export function RecipeForm({ recipe }: { recipe?: RecipeDetails }) {
  const save = useSaveRecipe(recipe?.id);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RecipeFormInput>({
    resolver: zodResolver(formSchema),
    defaultValues: recipe
      ? {
          title: recipe.title,
          description: recipe.description,
          category: recipe.category,
          difficulty: recipe.difficulty,
          cookingTime: recipe.cookingTime,
          servings: recipe.servings,
          imageUrl: recipe.imageUrl,
          ingredients: recipe.ingredients.map((value) => ({ value })),
          steps: recipe.steps.map((value) => ({ value })),
        }
      : {
          difficulty: "EASY",
          cookingTime: 30,
          servings: 2,
          imageUrl: null,
          ingredients: [{ value: "" }, { value: "" }],
          steps: [{ value: "" }, { value: "" }],
        },
  });

  const onSubmit = (values: RecipeFormInput) => {
    save.mutate({
      ...values,
      ingredients: toLines(values.ingredients),
      steps: toLines(values.steps),
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8" noValidate>
      <Controller
        control={control}
        name="imageUrl"
        render={({ field }) => <ImageUpload value={field.value ?? null} onChange={field.onChange} />}
      />

      <div className="space-y-2">
        <Label htmlFor="title">Название</Label>
        <Input id="title" placeholder="Например: Паста с грибами" {...register("title")} />
        {errors.title && <p className="text-sm text-destructive">{errors.title.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Короткое описание</Label>
        <Textarea
          id="description"
          rows={3}
          placeholder="Чем хорош этот рецепт и когда его готовить"
          {...register("description")}
        />
        {errors.description && (
          <p className="text-sm text-destructive">{errors.description.message}</p>
        )}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label>Категория</Label>
          <Controller
            control={control}
            name="category"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Выберите категорию" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(CATEGORY_LABELS).map(([value, label]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.category && <p className="text-sm text-destructive">{errors.category.message}</p>}
        </div>

        <div className="space-y-2">
          <Label>Сложность</Label>
          <Controller
            control={control}
            name="difficulty"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Укажите сложность" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(DIFFICULTY_LABELS).map(([value, label]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.difficulty && (
            <p className="text-sm text-destructive">{errors.difficulty.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="cookingTime">Время приготовления, мин</Label>
          <Input
            id="cookingTime"
            type="number"
            min={5}
            {...register("cookingTime", { valueAsNumber: true })}
          />
          {errors.cookingTime && (
            <p className="text-sm text-destructive">{errors.cookingTime.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="servings">Количество порций</Label>
          <Input
            id="servings"
            type="number"
            min={1}
            {...register("servings", { valueAsNumber: true })}
          />
          {errors.servings && <p className="text-sm text-destructive">{errors.servings.message}</p>}
        </div>
      </div>

      <DynamicListField
        control={control}
        register={register}
        errors={errors}
        name="ingredients"
        label="Ингредиенты"
        placeholder="Например: Мука — 200 г"
        addLabel="Добавить ингредиент"
      />

      <DynamicListField
        control={control}
        register={register}
        errors={errors}
        name="steps"
        label="Шаги приготовления"
        placeholder="Опишите шаг"
        addLabel="Добавить шаг"
        multiline
      />

      <Button type="submit" size="lg" disabled={save.isPending}>
        {save.isPending && <Loader2 className="animate-spin" />}
        {recipe ? "Сохранить изменения" : "Опубликовать рецепт"}
      </Button>
    </form>
  );
}

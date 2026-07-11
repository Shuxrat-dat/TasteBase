"use client";

import { GripVertical, Plus, Trash2 } from "lucide-react";
import {
  useFieldArray,
  type Control,
  type FieldErrors,
  type UseFormRegister,
} from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import type { RecipeFormInput } from "./recipe-form";

interface DynamicListFieldProps {
  control: Control<RecipeFormInput>;
  register: UseFormRegister<RecipeFormInput>;
  errors: FieldErrors<RecipeFormInput>;
  name: "ingredients" | "steps";
  label: string;
  placeholder: string;
  addLabel: string;
  multiline?: boolean;
}

export function DynamicListField({
  control,
  register,
  errors,
  name,
  label,
  placeholder,
  addLabel,
  multiline = false,
}: DynamicListFieldProps) {
  const { fields, append, remove } = useFieldArray({ control, name });

  const fieldErrors = errors[name];
  const listError = fieldErrors?.root?.message ?? fieldErrors?.message;

  return (
    <div className="space-y-3">
      <Label>{label}</Label>

      <div className="space-y-2">
        {fields.map((field, index) => (
          <div key={field.id} className="flex items-start gap-2">
            <GripVertical className="mt-2.5 h-4 w-4 shrink-0 text-muted-foreground/50" />

            <div className="flex-1">
              {multiline ? (
                <Textarea
                  placeholder={`${index + 1}. ${placeholder}`}
                  rows={2}
                  {...register(`${name}.${index}.value`)}
                />
              ) : (
                <Input placeholder={placeholder} {...register(`${name}.${index}.value`)} />
              )}
              {fieldErrors?.[index]?.value && (
                <p className="mt-1 text-sm text-destructive">
                  {fieldErrors[index]?.value?.message}
                </p>
              )}
            </div>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => remove(index)}
              disabled={fields.length <= 1}
              aria-label="Удалить строку"
            >
              <Trash2 className="text-muted-foreground" />
            </Button>
          </div>
        ))}
      </div>

      {listError && <p className="text-sm text-destructive">{listError}</p>}

      <Button type="button" variant="outline" size="sm" onClick={() => append({ value: "" })}>
        <Plus />
        {addLabel}
      </Button>
    </div>
  );
}

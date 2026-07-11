"use client";

import { RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CATEGORY_LABELS, DIFFICULTY_LABELS, SORT_OPTIONS } from "@/constants";
import type { Category, Difficulty, RecipeFilters as Filters, SortOption } from "@/types";

const ALL = "all";

interface RecipeFiltersProps {
  filters: Filters;
  hasActiveFilters: boolean;
  onApply: (patch: Partial<Filters>) => void;
  onReset: () => void;
}

export function RecipeFilters({ filters, hasActiveFilters, onApply, onReset }: RecipeFiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Select
        value={filters.category ?? ALL}
        onValueChange={(value) =>
          onApply({ category: value === ALL ? undefined : (value as Category) })
        }
      >
        <SelectTrigger className="w-[170px]" aria-label="Категория">
          <SelectValue placeholder="Категория" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={ALL}>Все категории</SelectItem>
          {Object.entries(CATEGORY_LABELS).map(([value, label]) => (
            <SelectItem key={value} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={filters.difficulty ?? ALL}
        onValueChange={(value) =>
          onApply({ difficulty: value === ALL ? undefined : (value as Difficulty) })
        }
      >
        <SelectTrigger className="w-[140px]" aria-label="Сложность">
          <SelectValue placeholder="Сложность" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={ALL}>Любая сложность</SelectItem>
          {Object.entries(DIFFICULTY_LABELS).map(([value, label]) => (
            <SelectItem key={value} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={filters.sort}
        onValueChange={(value) => onApply({ sort: value as SortOption })}
      >
        <SelectTrigger className="w-[170px]" aria-label="Сортировка">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {SORT_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {hasActiveFilters && (
        <Button variant="ghost" size="sm" onClick={onReset}>
          <RotateCcw />
          Сбросить
        </Button>
      )}
    </div>
  );
}

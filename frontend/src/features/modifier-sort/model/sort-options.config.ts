import type { ModifierSortKey } from "@/entities/modifier";

export const SORT_OPTIONS: { value: ModifierSortKey; label: string }[] = [
  { value: "position", label: "позиция" },
  { value: "name", label: "название" },
  { value: "updatedAt", label: "дата изменения" },
  { value: "createdAt", label: "дата создания" },
];

import type { ComponentSortKey } from "@/entities/component";

export const SORT_OPTIONS: { value: ComponentSortKey; label: string }[] = [
  { value: "position", label: "позиция" },
  { value: "name", label: "название" },
  { value: "updatedAt", label: "дата изменения" },
  { value: "createdAt", label: "дата создания" },
];

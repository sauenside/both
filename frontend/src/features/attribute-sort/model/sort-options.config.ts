import type { AttributeSortKey } from "@/entities/attribute";

export const SORT_OPTIONS: { value: AttributeSortKey; label: string }[] = [
  { value: "position", label: "позиция" },
  { value: "name", label: "название" },
  { value: "updatedAt", label: "дата изменения" },
  { value: "createdAt", label: "дата создания" },
];

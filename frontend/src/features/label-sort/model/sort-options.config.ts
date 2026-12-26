import type { LabelSortKey } from "@/entities/label";

export const SORT_OPTIONS: { value: LabelSortKey; label: string }[] = [
  { value: "position", label: "позиция" },
  { value: "name", label: "название" },
  { value: "updatedAt", label: "дата изменения" },
  { value: "createdAt", label: "дата создания" },
];

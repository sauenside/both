import type { VacancySortKey } from "@/entities/vacancy";

export const SORT_OPTIONS: { value: VacancySortKey; label: string }[] = [
  { value: "position", label: "позиция" },
  { value: "name", label: "название" },
  { value: "updatedAt", label: "дата изменения" },
  { value: "createdAt", label: "дата создания" },
];

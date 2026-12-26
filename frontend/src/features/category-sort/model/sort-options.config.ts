import type { CategorySortKey } from "@/entities/category";

export const SORT_OPTIONS: { value: CategorySortKey; label: string }[] = [
  { value: "position", label: "позиция" },
  { value: "name", label: "название" },
  { value: "products", label: "количество товаров" },
  { value: "updatedAt", label: "дата изменения" },
  { value: "createdAt", label: "дата создания" },
];

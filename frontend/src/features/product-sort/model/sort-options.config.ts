import type { ProductSortKey } from "@/entities/product";

export const SORT_OPTIONS: { value: ProductSortKey; label: string }[] = [
  { value: "position", label: "позиция" },
  { value: "name", label: "название" },
  { value: "price", label: "цена" },
  { value: "updatedAt", label: "дата изменения" },
  { value: "createdAt", label: "дата создания" },
];

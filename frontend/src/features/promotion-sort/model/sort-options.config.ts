import type { PromotionSortKey } from "@/entities/promotion";

export const SORT_OPTIONS: { value: PromotionSortKey; label: string }[] = [
  { value: "position", label: "позиция" },
  { value: "name", label: "название" },
  { value: "startsAt", label: "дата начала" },
  { value: "updatedAt", label: "дата изменения" },
  { value: "createdAt", label: "дата создания" },
];

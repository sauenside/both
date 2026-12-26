import type { ReviewSortKey } from "@/entities/review";

export const SORT_OPTIONS: { value: ReviewSortKey; label: string }[] = [
  { value: "createdAt", label: "дата отзыва" },
  { value: "rating", label: "оценка" },
  { value: "updatedAt", label: "дата изменения" },
];

import type { ApiErrorMessages } from "@/shared/api/schemas";
import { reviewStatusSchema, type ReviewStatus } from "./schemas";

type Forms = [one: string, few: string, many: string];

// Склонения для plural(): «1 отзыв», «2 отзыва», «5 отзывов»
export const REVIEW_NOUNS: { nominative: Forms; accusative: Forms } = {
  nominative: ["отзыв", "отзыва", "отзывов"],
  accusative: ["отзыв", "отзыва", "отзывов"],
};

export const REVIEW_STATUSES = reviewStatusSchema.options;

export const REVIEW_STATUS_LABEL: Record<ReviewStatus, string> = {
  NEW: "новый",
  PUBLISHED: "показан",
  HIDDEN: "скрыт",
};

export const REVIEW_NOT_FOUND_MESSAGE = "отзыв не найден, возможно, его уже удалили";

export const REVIEW_ERROR_MESSAGES: ApiErrorMessages = {
  REVIEW_NOT_FOUND: REVIEW_NOT_FOUND_MESSAGE,
};

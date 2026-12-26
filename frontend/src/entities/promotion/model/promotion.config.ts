import type { ApiErrorMessages } from "@/shared/api/schemas";
import { promotionPhaseSchema, type DiscountType, type PromotionPhase } from "./schemas";

type Forms = [one: string, few: string, many: string];

// Склонения для plural(): «1 акция», «2 акции», «5 акций»
export const PROMOTION_NOUNS: { nominative: Forms; accusative: Forms } = {
  nominative: ["акция", "акции", "акций"],
  accusative: ["акцию", "акции", "акций"],
};

// Порядок в форме и фильтре
export const DISCOUNT_TYPES: DiscountType[] = ["PERCENT", "AMOUNT", "NONE"];

export const DISCOUNT_TYPE_LABEL: Record<DiscountType, string> = {
  PERCENT: "процент",
  AMOUNT: "сумма",
  NONE: "без скидки",
};

export const PROMOTION_PHASES = promotionPhaseSchema.options;

export const PROMOTION_PHASE_LABEL: Record<PromotionPhase, string> = {
  scheduled: "запланирована",
  running: "идёт",
  ended: "завершена",
};

export const PROMOTION_NOT_FOUND_MESSAGE = "акция не найдена, возможно, её уже удалили";

export const PROMOTION_SLUG_TAKEN_MESSAGE = "этот адрес уже занят другой акцией";

export const PROMOTION_ERROR_MESSAGES: ApiErrorMessages = {
  PROMOTION_NOT_FOUND: PROMOTION_NOT_FOUND_MESSAGE,
  PROMOTION_SLUG_TAKEN: PROMOTION_SLUG_TAKEN_MESSAGE,
};

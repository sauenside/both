// Модель
export {
  discountTypeSchema,
  type Promotion,
  type PromotionInput,
  type PromotionListItem,
} from "./model/schemas";
export {
  DISCOUNT_TYPES,
  DISCOUNT_TYPE_LABEL,
  PROMOTION_ERROR_MESSAGES,
  PROMOTION_NOT_FOUND_MESSAGE,
  PROMOTION_NOUNS,
  PROMOTION_PHASES,
  PROMOTION_PHASE_LABEL,
  PROMOTION_SLUG_TAKEN_MESSAGE,
} from "./model/promotion.config";
export { discountLabel } from "./model/discount-label";
export { periodLabel } from "./model/period-label";

// API
export * from "./api";

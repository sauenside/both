import { formatMoney } from "@/shared/lib/formatters";
import { DISCOUNT_TYPE_LABEL } from "./promotion.config";
import type { Promotion } from "./schemas";

// Скидка одной строкой: «10%», «500 ₸», «без скидки»
export const discountLabel = ({ discountType, discountValue }: Pick<Promotion, "discountType" | "discountValue">) => {
  if (discountType === "NONE" || discountValue === null) return DISCOUNT_TYPE_LABEL.NONE;
  return discountType === "PERCENT" ? `${discountValue}%` : formatMoney(discountValue);
};

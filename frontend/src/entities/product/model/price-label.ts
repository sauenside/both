import { formatMoney } from "@/shared/lib/formatters";
import { SHORT_UNIT_LABEL } from "./product.config";
import type { Product } from "./schemas";

export const NO_PRICE_LABEL = "цена по запросу";

// Цена одной строкой: «1 200 ₸», «900 ₸ за кг», «цена по запросу»
export const priceLabel = ({ price, unit }: Pick<Product, "price" | "unit">) => {
  if (price === null) return NO_PRICE_LABEL;
  // За штуку не пишем, это понятно и так
  return unit === "PIECE" ? formatMoney(price) : `${formatMoney(price)} за ${SHORT_UNIT_LABEL[unit]}`;
};

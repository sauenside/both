import type { ApiErrorMessages } from "@/shared/api/schemas";
import type { VisibilityLabels } from "@/shared/lib/visibility";
import type { ComponentUnit, ProductType, ProductUnit } from "./schemas";

type Forms = [one: string, few: string, many: string];

// Склонения для plural(): «1 товар», «2 товара», «5 товаров»
export const PRODUCT_NOUNS: { nominative: Forms; accusative: Forms } = {
  nominative: ["товар", "товара", "товаров"],
  accusative: ["товар", "товара", "товаров"],
};

export const VARIANT_NOUNS: Forms = ["разновидность", "разновидности", "разновидностей"];

export const PRODUCT_TYPE_LABEL: Record<ProductType, string> = {
  SIMPLE: "товар",
  BUNDLE: "набор",
};

// У товара isActive значит наличие, а не доступ
export const PRODUCT_STATUS_LABEL: VisibilityLabels = {
  available: "в наличии",
  unavailable: "нет в наличии",
  hidden: "скрыт",
};

export const VARIANT_STATUS_LABEL: VisibilityLabels = {
  ...PRODUCT_STATUS_LABEL,
  hidden: "скрыта",
};

// Товар показан, но его категория или её родитель скрыты
export const PRODUCT_HIDDEN_BY_CATEGORY_NOTE = "скрыт через категорию";

// За что указана цена
export const PRODUCT_UNIT_LABEL: Record<ProductUnit, string> = {
  PIECE: "штука",
  GRAM: "грамм",
  KILOGRAM: "килограмм",
  MILLILITER: "миллилитр",
  LITER: "литр",
  METER: "метр",
};

// Коротко: после числа и в цене «за кг»
export const SHORT_UNIT_LABEL: Record<ComponentUnit, string> = {
  PIECE: "шт",
  GRAM: "г",
  KILOGRAM: "кг",
  MILLILITER: "мл",
  LITER: "л",
  METER: "м",
  PERCENT: "%",
};

export const PRODUCT_NOT_FOUND_MESSAGE = "товар не найден, возможно, его уже удалили";

export const PRODUCT_SLUG_TAKEN_MESSAGE = "этот адрес уже занят другим товаром";

export const PRODUCT_SKU_TAKEN_MESSAGE = "этот артикул уже есть у другого товара или разновидности";

export const PRODUCT_VARIANTS_IN_BUNDLE_MESSAGE =
  "товар входит в набор, поэтому разновидностей у него быть не может, сначала уберите его оттуда";

export const PRODUCT_ERROR_MESSAGES: ApiErrorMessages = {
  PRODUCT_NOT_FOUND: PRODUCT_NOT_FOUND_MESSAGE,
  PRODUCT_SLUG_TAKEN: PRODUCT_SLUG_TAKEN_MESSAGE,
  PRODUCT_SKU_TAKEN: PRODUCT_SKU_TAKEN_MESSAGE,
  PRODUCT_IN_USE: "нельзя удалить: товар входит в набор, сначала уберите его оттуда",
  PRODUCT_VARIANTS_IN_BUNDLE: PRODUCT_VARIANTS_IN_BUNDLE_MESSAGE,
};

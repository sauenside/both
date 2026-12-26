export const VISIBILITY_STATUSES = ["available", "unavailable", "hidden"] as const;

// available — открывается; unavailable — видна серой «Скоро»; hidden — покупатели не видят
export type VisibilityStatus = (typeof VISIBILITY_STATUSES)[number];

export type VisibilityLabels = Record<VisibilityStatus, string>;

// Подписи по умолчанию; у сущности могут быть свои, например «в наличии» у товара
export const VISIBILITY_LABEL: VisibilityLabels = {
  available: "доступна",
  unavailable: "недоступна",
  hidden: "скрыта",
};

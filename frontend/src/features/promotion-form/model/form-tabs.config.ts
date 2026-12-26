import type { Lang } from "@/shared/config/langs";
import { localizedKeys, localizedLabels, missingLangs } from "@/shared/lib/localized";
import { SLUG_LABEL } from "@/shared/lib/slug";
import { getDiscountError, isPeriodValid, type PromotionFormValues } from "./promotion-form.schema";

export type FormTab = "main" | "terms" | "products" | "banner" | "visibility" | "info";

export const FORM_TABS: { value: FormTab; label: string }[] = [
  { value: "main", label: "основное" },
  { value: "terms", label: "условия" },
  { value: "products", label: "товары" },
  { value: "banner", label: "баннер" },
  { value: "visibility", label: "видимость" },
  { value: "info", label: "информация" },
];

// На какой вкладке поле: туда переключаемся, если в нём ошибка
export const FIELD_TAB: Partial<Record<keyof PromotionFormValues, FormTab>> = {
  ...Object.fromEntries([...localizedKeys("name"), ...localizedKeys("description")].map((key) => [key, "main"])),
  slug: "main",
  position: "main",
  discountValue: "terms",
  startsAt: "terms",
  endsAt: "terms",
  products: "products",
  picture: "banner",
};

// Подписи полей в уведомлении об ошибках, в порядке формы
export const FIELD_LABEL: Partial<Record<keyof PromotionFormValues, string>> = {
  ...localizedLabels("name", "название"),
  ...localizedLabels("description", "описание"),
  slug: SLUG_LABEL,
  position: "позиция",
  discountValue: "размер скидки",
  startsAt: "начало",
  endsAt: "окончание",
  products: "товары",
  picture: "баннер",
};

// Точка на вкладке, где что-то не заполнено
export const getTabWarnings = (
  values: PromotionFormValues,
  requiredLangs: readonly Lang[],
): Partial<Record<FormTab, boolean>> => ({
  main: missingLangs(values, "name", requiredLangs).length > 0,
  terms: getDiscountError(values) !== undefined || !isPeriodValid(values),
});

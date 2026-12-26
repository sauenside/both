import type { ProductType } from "@/entities/product";
import type { Lang } from "@/shared/config/langs";
import { localizedKeys, localizedLabels, missingLangs } from "@/shared/lib/localized";
import { SLUG_LABEL } from "@/shared/lib/slug";
import type { ProductFormValues } from "./product-form.schema";

export type FormTab =
  | "main"
  | "appearance"
  | "price"
  | "attributes"
  | "components"
  | "modifiers"
  | "bundle"
  | "recommendations"
  | "visibility"
  | "info";

// type — вкладка есть только у товара этого вида
export const FORM_TABS: { value: FormTab; label: string; type?: ProductType }[] = [
  { value: "main", label: "основное" },
  { value: "appearance", label: "оформление" },
  { value: "price", label: "цена" },
  { value: "attributes", label: "атрибуты", type: "SIMPLE" },
  { value: "components", label: "состав", type: "SIMPLE" },
  { value: "modifiers", label: "модификаторы", type: "SIMPLE" },
  { value: "bundle", label: "что входит", type: "BUNDLE" },
  { value: "recommendations", label: "рекомендации" },
  { value: "visibility", label: "видимость" },
  { value: "info", label: "информация" },
];

// На какой вкладке поле: туда переключаемся, если в нём ошибка
export const FIELD_TAB: Partial<Record<keyof ProductFormValues, FormTab>> = {
  ...Object.fromEntries([...localizedKeys("name"), ...localizedKeys("description")].map((key) => [key, "main"])),
  categoryId: "main",
  slug: "main",
  sku: "main",
  labelIds: "main",
  position: "main",
  mediaType: "appearance",
  emoji: "appearance",
  pictures: "appearance",
  price: "price",
  attributes: "attributes",
  variants: "attributes",
  components: "components",
  modifiers: "modifiers",
  bundleGroups: "bundle",
  recommendations: "recommendations",
  availableFrom: "visibility",
  availableUntil: "visibility",
};

// Подписи полей в уведомлении об ошибках, в порядке формы
export const FIELD_LABEL: Partial<Record<keyof ProductFormValues, string>> = {
  ...localizedLabels("name", "название"),
  ...localizedLabels("description", "описание"),
  categoryId: "категория",
  slug: SLUG_LABEL,
  sku: "артикул",
  labelIds: "метки",
  position: "позиция",
  emoji: "эмодзи",
  pictures: "фото",
  price: "цена",
  attributes: "атрибуты",
  variants: "разновидности",
  components: "состав",
  modifiers: "модификаторы",
  bundleGroups: "что входит",
  recommendations: "рекомендации",
  availableFrom: "доступен с",
  availableUntil: "доступен до",
};

// Точка на вкладке, где что-то не заполнено
export const getTabWarnings = (
  values: ProductFormValues,
  requiredLangs: readonly Lang[],
): Partial<Record<FormTab, boolean>> => ({
  main: values.categoryId === "" || missingLangs(values, "name", requiredLangs).length > 0,
  appearance: values.mediaType === "EMOJI" && !values.emoji.trim(),
  bundle: values.bundleGroups.length === 0,
});

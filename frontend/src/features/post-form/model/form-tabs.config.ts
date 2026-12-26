import type { Lang } from "@/shared/config/langs";
import { localizedKeys, localizedLabels, missingLangs } from "@/shared/lib/localized";
import { SLUG_LABEL } from "@/shared/lib/slug";
import type { PostFormValues } from "./post-form.schema";

export type FormTab = "main" | "pictures" | "visibility" | "qr" | "info";

type FormTabItem = {
  value: FormTab;
  label: string;
  // Вкладка есть только у сохранённой публикации
  savedOnly?: boolean;
};

export const FORM_TABS: FormTabItem[] = [
  { value: "main", label: "основное" },
  { value: "pictures", label: "фото" },
  { value: "visibility", label: "видимость" },
  { value: "qr", label: "QR-код", savedOnly: true },
  { value: "info", label: "информация", savedOnly: true },
];

// На какой вкладке поле: туда переключаемся, если в нём ошибка
export const FIELD_TAB: Partial<Record<keyof PostFormValues, FormTab>> = {
  ...Object.fromEntries([...localizedKeys("title"), ...localizedKeys("content")].map((key) => [key, "main"])),
  slug: "main",
  publishedAt: "visibility",
  pictures: "pictures",
};

// Подписи полей в уведомлении об ошибках, в порядке формы
export const FIELD_LABEL: Partial<Record<keyof PostFormValues, string>> = {
  ...localizedLabels("title", "заголовок"),
  ...localizedLabels("content", "текст"),
  slug: SLUG_LABEL,
  pictures: "фото",
  publishedAt: "дата публикации",
};

// Точка на вкладке, где что-то не заполнено
export const getTabWarnings = (
  values: PostFormValues,
  requiredLangs: readonly Lang[],
): Partial<Record<FormTab, boolean>> => ({
  main: missingLangs(values, "title", requiredLangs).length > 0,
});

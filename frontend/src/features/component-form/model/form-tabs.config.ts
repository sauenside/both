import { getAppearanceIssue } from "@/entities/media";
import type { Lang } from "@/shared/config/langs";
import { localizedKeys, localizedLabels, missingLangs } from "@/shared/lib/localized";
import type { ComponentFormValues } from "./component-form.schema";

export type FormTab = "main" | "media" | "visibility" | "info";

export const FORM_TABS: { value: FormTab; label: string }[] = [
  { value: "main", label: "основное" },
  { value: "media", label: "оформление" },
  { value: "visibility", label: "видимость" },
  { value: "info", label: "информация" },
];

// На какой вкладке поле: туда переключаемся, если в нём ошибка
export const FIELD_TAB: Partial<Record<keyof ComponentFormValues, FormTab>> = {
  ...Object.fromEntries([...localizedKeys("name"), ...localizedKeys("description")].map((key) => [key, "main"])),
  note: "main",
  position: "main",
  emoji: "media",
  picture: "media",
};

// Подписи полей в уведомлении об ошибках, в порядке формы
export const FIELD_LABEL: Partial<Record<keyof ComponentFormValues, string>> = {
  ...localizedLabels("name", "название"),
  ...localizedLabels("description", "описание"),
  note: "заметка",
  position: "позиция",
  emoji: "эмодзи",
  picture: "картинка",
};

// Точка на вкладке, где что-то не заполнено
export const getTabWarnings = (
  values: ComponentFormValues,
  requiredLangs: readonly Lang[],
): Partial<Record<FormTab, boolean>> => ({
  main: missingLangs(values, "name", requiredLangs).length > 0,
  media: !!getAppearanceIssue(values),
});

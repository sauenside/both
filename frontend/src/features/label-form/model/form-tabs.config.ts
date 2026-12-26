import type { Lang } from "@/shared/config/langs";
import { localizedKeys, localizedLabels, missingLangs } from "@/shared/lib/localized";
import type { LabelFormValues } from "./label-form.schema";

export type FormTab = "main" | "appearance" | "visibility" | "info";

export const FORM_TABS: { value: FormTab; label: string }[] = [
  { value: "main", label: "основное" },
  { value: "appearance", label: "оформление" },
  { value: "visibility", label: "видимость" },
  { value: "info", label: "информация" },
];

// На какой вкладке поле: туда переключаемся, если в нём ошибка
export const FIELD_TAB: Partial<Record<keyof LabelFormValues, FormTab>> = {
  ...Object.fromEntries(localizedKeys("name").map((key) => [key, "main"])),
  position: "main",
  color: "appearance",
  emoji: "appearance",
};

// Подписи полей в уведомлении об ошибках, в порядке формы
export const FIELD_LABEL: Partial<Record<keyof LabelFormValues, string>> = {
  ...localizedLabels("name", "название"),
  position: "позиция",
  color: "цвет фона",
  emoji: "эмодзи",
};

// Точка на вкладке, где что-то не заполнено
export const getTabWarnings = (
  values: LabelFormValues,
  requiredLangs: readonly Lang[],
): Partial<Record<FormTab, boolean>> => ({
  main: missingLangs(values, "name", requiredLangs).length > 0,
});

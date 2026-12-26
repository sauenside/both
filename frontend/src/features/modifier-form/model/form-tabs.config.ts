import type { Lang } from "@/shared/config/langs";
import { localizedKeys, localizedLabels, missingLangs, repeatedLangs } from "@/shared/lib/localized";
import { hasTooManyDefaults, isLimitValid, type ModifierFormValues } from "./modifier-form.schema";

export type FormTab = "main" | "options" | "rules" | "visibility" | "info";

export const FORM_TABS: { value: FormTab; label: string }[] = [
  { value: "main", label: "основное" },
  { value: "options", label: "варианты" },
  { value: "rules", label: "правила выбора" },
  { value: "visibility", label: "видимость" },
  { value: "info", label: "информация" },
];

// На какой вкладке поле: туда переключаемся, если в нём ошибка
export const FIELD_TAB: Partial<Record<keyof ModifierFormValues, FormTab>> = {
  ...Object.fromEntries([...localizedKeys("name"), ...localizedKeys("description")].map((key) => [key, "main"])),
  note: "main",
  position: "main",
  options: "options",
  limitCount: "rules",
};

// Подписи полей в уведомлении об ошибках, в порядке формы
export const FIELD_LABEL: Partial<Record<keyof ModifierFormValues, string>> = {
  ...localizedLabels("name", "название"),
  ...localizedLabels("description", "описание"),
  note: "заметка",
  position: "позиция",
  options: "варианты",
  limitCount: "сколько можно выбрать",
};

// Точка на вкладке, где что-то не заполнено
export const getTabWarnings = (
  values: ModifierFormValues,
  requiredLangs: readonly Lang[],
  defaultLang: Lang,
): Partial<Record<FormTab, boolean>> => ({
  main: missingLangs(values, "name", requiredLangs).length > 0,
  options:
    values.options.length === 0 ||
    values.options.some(
      (option, index) =>
        missingLangs(option, "name", [defaultLang]).length > 0 ||
        repeatedLangs(values.options, index, "name", requiredLangs).length > 0,
    ) ||
    hasTooManyDefaults(values),
  rules: !isLimitValid(values),
});

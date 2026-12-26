import type { Lang } from "@/shared/config/langs";
import { localizedKeys, localizedLabels, missingLangs } from "@/shared/lib/localized";
import { isValuesReady, type AttributeFormValues } from "./attribute-form.schema";

export type FormTab = "main" | "values" | "visibility" | "info";

export const FORM_TABS: { value: FormTab; label: string }[] = [
  { value: "main", label: "основное" },
  { value: "values", label: "значения" },
  { value: "visibility", label: "видимость" },
  { value: "info", label: "информация" },
];

// На какой вкладке поле: туда переключаемся, если в нём ошибка
export const FIELD_TAB: Partial<Record<keyof AttributeFormValues, FormTab>> = {
  ...Object.fromEntries([...localizedKeys("name"), ...localizedKeys("unit")].map((key) => [key, "main"])),
  note: "main",
  position: "main",
  newValue: "values",
  values: "values",
};

// Подписи полей в уведомлении об ошибках, в порядке формы
export const FIELD_LABEL: Partial<Record<keyof AttributeFormValues, string>> = {
  ...localizedLabels("name", "название"),
  note: "заметка",
  ...localizedLabels("unit", "единица"),
  position: "позиция",
  newValue: "значения",
};

// Точка на вкладке, где что-то не заполнено
export const getTabWarnings = (
  values: AttributeFormValues,
  requiredLangs: readonly Lang[],
  defaultLang: Lang,
): Partial<Record<FormTab, boolean>> => ({
  main: missingLangs(values, "name", requiredLangs).length > 0,
  values: !isValuesReady(values, defaultLang),
});

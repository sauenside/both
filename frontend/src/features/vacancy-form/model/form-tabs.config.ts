import type { Lang } from "@/shared/config/langs";
import { localizedKeys, localizedLabels, missingLangs } from "@/shared/lib/localized";
import { SLUG_LABEL } from "@/shared/lib/slug";
import { isSalaryRangeValid, type VacancyFormValues } from "./vacancy-form.schema";

export type FormTab = "main" | "terms" | "contacts" | "visibility" | "info";

export const FORM_TABS: { value: FormTab; label: string }[] = [
  { value: "main", label: "основное" },
  { value: "terms", label: "условия" },
  { value: "contacts", label: "контакты" },
  { value: "visibility", label: "видимость" },
  { value: "info", label: "информация" },
];

// На какой вкладке поле: туда переключаемся, если в нём ошибка
export const FIELD_TAB: Partial<Record<keyof VacancyFormValues, FormTab>> = {
  ...Object.fromEntries([...localizedKeys("name"), ...localizedKeys("description")].map((key) => [key, "main"])),
  slug: "main",
  position: "main",
  salaryFrom: "terms",
  salaryTo: "terms",
  contactName: "contacts",
  phone: "contacts",
};

// Подписи полей в уведомлении об ошибках, в порядке формы
export const FIELD_LABEL: Partial<Record<keyof VacancyFormValues, string>> = {
  ...localizedLabels("name", "название"),
  ...localizedLabels("description", "описание"),
  slug: SLUG_LABEL,
  position: "позиция",
  salaryFrom: "зарплата от",
  salaryTo: "зарплата до",
  phone: "телефон",
  contactName: "кого спросить",
};

// Точка на вкладке, где что-то не заполнено
export const getTabWarnings = (
  values: VacancyFormValues,
  requiredLangs: readonly Lang[],
): Partial<Record<FormTab, boolean>> => ({
  main: missingLangs(values, "name", requiredLangs).length > 0,
  terms: !isSalaryRangeValid(values),
  contacts: values.phone.trim() === "",
});

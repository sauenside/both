import type { Lang } from "@/shared/config/langs";
import { localizedKeys, localizedLabels, missingLangs } from "@/shared/lib/localized";
import type { BusinessFormValues } from "./business-form.schema";

export type FormTab =
  | "main"
  | "appearance"
  | "contacts"
  | "links"
  | "schedule"
  | "service"
  | "visibility"
  | "info";

export const FORM_TABS: { value: FormTab; label: string }[] = [
  { value: "main", label: "основное" },
  { value: "appearance", label: "оформление" },
  { value: "contacts", label: "контакты" },
  { value: "links", label: "соцсети" },
  { value: "schedule", label: "график" },
  { value: "service", label: "сервис" },
  { value: "visibility", label: "видимость" },
  { value: "info", label: "информация" },
];

// На какой вкладке поле: туда переключаемся, если в нём ошибка
export const FIELD_TAB: Partial<Record<keyof BusinessFormValues, FormTab>> = {
  ...Object.fromEntries([...localizedKeys("name"), ...localizedKeys("description")].map((key) => [key, "main"])),
  position: "main",
  logo: "appearance",
  cover: "appearance",
  ...Object.fromEntries(localizedKeys("address").map((key) => [key, "contacts"])),
  phones: "contacts",
  email: "contacts",
  mapUrl: "contacts",
  siteUrl: "contacts",
  links: "links",
  schedule: "schedule",
  serviceCharge: "service",
  wifiName: "service",
  wifiPassword: "service",
  isDefault: "visibility",
  isEnabled: "visibility",
};

// Подписи полей в уведомлении об ошибках, в порядке формы
export const FIELD_LABEL: Partial<Record<keyof BusinessFormValues, string>> = {
  ...localizedLabels("name", "название"),
  ...localizedLabels("description", "описание"),
  position: "позиция",
  logo: "логотип",
  cover: "обложка",
  phones: "телефоны",
  email: "почта",
  ...localizedLabels("address", "адрес"),
  mapUrl: "ссылка на карту",
  siteUrl: "сайт филиала",
  links: "соцсети",
  schedule: "график",
  serviceCharge: "обслуживание",
  wifiName: "название Wi-Fi",
  wifiPassword: "пароль Wi-Fi",
  isDefault: "филиал по умолчанию",
  isEnabled: "показывать покупателям",
};

// Точка на вкладке, где что-то не заполнено
export const getTabWarnings = (
  values: BusinessFormValues,
  requiredLangs: readonly Lang[],
): Partial<Record<FormTab, boolean>> => ({
  main: missingLangs(values, "name", requiredLangs).length > 0,
});

import type { Settings } from "@/shared/database";

// Витрине не нужны служебные поля
export const toClientSettings = ({ enabledLocales, defaultLocale, timeZone }: Settings) => ({
  enabledLocales,
  defaultLocale,
  timeZone,
});

export const toSecretSettings = ({ id: _id, ...settings }: Settings) => settings;

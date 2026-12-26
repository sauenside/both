import { z } from "zod";
import { LOCALES } from "@/shared/config/langs";

const localeSchema = z.enum(LOCALES);

// Какие языки показывает сайт магазина и на каком открывается
export const settingsSchema = z.object({
  enabledLocales: z.array(localeSchema).min(1),
  defaultLocale: localeSchema,
  // Например, Asia/Almaty: по этому времени товары доступны «с 08:00 до 11:00»
  timeZone: z.string(),
  updatedAt: z.string(),
});

export type Settings = z.infer<typeof settingsSchema>;
export type SettingsInput = Partial<Omit<Settings, "updatedAt">>;

import { z } from "zod";
import { LOCALES } from "@/shared/i18n";
import { createZodDto, requireAnyField } from "@/shared/zod";

const isTimeZone = (timeZone: string) => {
  try {
    return Boolean(new Intl.DateTimeFormat("en", { timeZone }));
  } catch {
    return false;
  }
};

export const updateSettingsSchema = requireAnyField(
  z.strictObject({
    enabledLocales: z
      .array(z.enum(LOCALES))
      .min(1)
      .refine((locales) => new Set(locales).size === locales.length, { message: "locales must be unique" })
      .optional(),
    defaultLocale: z.enum(LOCALES).optional(),
    timeZone: z.string().max(100).refine(isTimeZone, { message: "expected time zone: Asia/Almaty" }).optional(),
  }),
);

export class UpdateSettingsDto extends createZodDto(updateSettingsSchema) {}

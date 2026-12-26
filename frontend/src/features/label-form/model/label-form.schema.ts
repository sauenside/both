import { z } from "zod";
import type { Label, LabelInput } from "@/entities/label";
import type { Lang } from "@/shared/config/langs";
import { DEFAULT_COLOR } from "@/shared/lib/color";
import { localizedFields, localizedShape, missingLangs } from "@/shared/lib/localized";
import { RULE_MESSAGES, nameRule, positionRule } from "@/shared/lib/schemas";

// Палитра и выбор эмодзи ошибиться не дают, эти поля может отклонить только сервер
export const LABEL_RULE_MESSAGES = {
  color: "выберите другой цвет",
  emoji: "выберите другой эмодзи",
} as const;

const formShape = z.object({
  ...localizedShape("name", nameRule),
  emoji: z.string(),
  color: z.string(),
  isEnabled: z.boolean(),
  position: positionRule,
});

export type LabelFormValues = z.infer<typeof formShape>;

// requiredLangs — включённые на сайте языки: на них название обязательно, на остальных может быть пустым
export const createLabelFormSchema = (requiredLangs: readonly Lang[]) =>
  formShape.superRefine((values, ctx) => {
    for (const lang of missingLangs(values, "name", requiredLangs)) {
      ctx.addIssue({ code: "custom", path: [`name${lang}`], message: RULE_MESSAGES.nameRequired });
    }
  });

export const toFormValues = (label: Label | undefined, defaultPosition: number): LabelFormValues => ({
  ...localizedFields("name", (key) => label?.[key] ?? ""),
  emoji: label?.emoji ?? "",
  color: label?.color ?? DEFAULT_COLOR,
  isEnabled: label?.isEnabled ?? true,
  position: label?.position ?? defaultPosition,
});

// Метку без эмодзи сервер хранит с null
export const toLabelInput = (values: LabelFormValues): LabelInput => ({
  ...values,
  ...localizedFields("name", (key) => values[key].trim()),
  emoji: values.emoji.trim() || null,
});

import { z } from "zod";
import type { Component, ComponentInput } from "@/entities/component";
import {
  APPEARANCE_RULE_MESSAGES,
  appearanceFormShape,
  getAppearanceIssue,
  toAppearanceFormValues,
  toAppearanceInput,
} from "@/entities/media";
import type { Lang } from "@/shared/config/langs";
import { localizedFields, localizedShape, missingLangs } from "@/shared/lib/localized";
import { RULE_MESSAGES, descriptionRule, nameRule, noteRule, positionRule } from "@/shared/lib/schemas";

const formShape = z.object({
  ...localizedShape("name", nameRule),
  ...localizedShape("description", descriptionRule),
  note: noteRule,
  ...appearanceFormShape,
  isAllergen: z.boolean(),
  isEnabled: z.boolean(),
  position: positionRule,
});

export type ComponentFormValues = z.infer<typeof formShape>;

// requiredLangs — включённые на сайте языки: на них название обязательно, на остальных может быть пустым
export const createComponentFormSchema = (requiredLangs: readonly Lang[]) =>
  formShape.superRefine((values, ctx) => {
    for (const lang of missingLangs(values, "name", requiredLangs)) {
      ctx.addIssue({ code: "custom", path: [`name${lang}`], message: RULE_MESSAGES.nameRequired });
    }
    const appearanceIssue = getAppearanceIssue(values);
    if (appearanceIssue) {
      ctx.addIssue({ code: "custom", path: [appearanceIssue], message: APPEARANCE_RULE_MESSAGES[appearanceIssue] });
    }
  });

export const toFormValues = (component: Component | undefined, defaultPosition: number): ComponentFormValues => ({
  ...localizedFields("name", (key) => component?.[key] ?? ""),
  ...localizedFields("description", (key) => component?.[key] ?? ""),
  note: component?.note ?? "",
  ...toAppearanceFormValues(component ?? { mediaType: "NONE", emoji: null, picture: null }),
  isAllergen: component?.isAllergen ?? false,
  isEnabled: component?.isEnabled ?? true,
  position: component?.position ?? defaultPosition,
});

// Пустые описание и заметку сервер хранит как null
export const toComponentInput = ({ mediaType, emoji, picture, ...values }: ComponentFormValues): ComponentInput => ({
  ...values,
  ...toAppearanceInput({ mediaType, emoji, picture }),
  ...localizedFields("name", (key) => values[key].trim()),
  ...localizedFields("description", (key) => values[key].trim()),
  note: values.note.trim(),
});

import { z } from "zod";
import type { Category, CategoryInput } from "@/entities/category";
import {
  APPEARANCE_RULE_MESSAGES,
  appearanceFormShape,
  getAppearanceIssue,
  toAppearanceFormValues,
  toAppearanceInput,
} from "@/entities/media";
import type { Lang } from "@/shared/config/langs";
import { localizedFields, localizedShape } from "@/shared/lib/localized";
import { RULE_MESSAGES, descriptionRule, nameRule, positionRule, slugRule } from "@/shared/lib/schemas";

// requiredLangs — включённые на сайте языки: на них название обязательно, на остальных может быть пустым
export const createCategoryFormSchema = (requiredLangs: readonly Lang[]) =>
  z
    .object({
      slug: slugRule,
      // true, пока адрес не меняли вручную: тогда он собирается из русского названия
      slugAuto: z.boolean(),
      ...localizedShape("name", nameRule),
      ...localizedShape("description", descriptionRule),
      parentId: z.string().nullable(),
      position: positionRule,
      ...appearanceFormShape,
      isActive: z.boolean(),
      isEnabled: z.boolean(),
      attributeIds: z.array(z.string()),
    })
    .superRefine((values, ctx) => {
      for (const lang of requiredLangs) {
        if (!values[`name${lang}`].trim()) {
          ctx.addIssue({ code: "custom", path: [`name${lang}`], message: RULE_MESSAGES.nameRequired });
        }
      }
      const appearanceIssue = getAppearanceIssue(values);
      if (appearanceIssue) {
        ctx.addIssue({ code: "custom", path: [appearanceIssue], message: APPEARANCE_RULE_MESSAGES[appearanceIssue] });
      }
    });

export type CategoryFormValues = z.infer<ReturnType<typeof createCategoryFormSchema>>;

type FormDefaults = { parentId: string | null; position: number };

export const toFormValues = (category: Category | undefined, defaults: FormDefaults): CategoryFormValues =>
  category
    ? {
        slug: category.slug,
        slugAuto: false,
        ...localizedFields("name", (key) => category[key]),
        ...localizedFields("description", (key) => category[key] ?? ""),
        parentId: category.parentId,
        position: category.position,
        ...toAppearanceFormValues(category),
        isActive: category.isActive,
        isEnabled: category.isEnabled,
        attributeIds: category.attributeIds,
      }
    : {
        slug: "",
        slugAuto: true,
        ...localizedFields("name", () => ""),
        ...localizedFields("description", () => ""),
        parentId: defaults.parentId,
        position: defaults.position,
        mediaType: "EMOJI",
        emoji: "🏷️",
        picture: null,
        isActive: true,
        isEnabled: true,
        attributeIds: [],
      };

// Пустое описание сервер хранит как null
export const toCategoryInput = ({
  mediaType,
  emoji,
  picture,
  slugAuto: _slugAuto,
  ...values
}: CategoryFormValues): CategoryInput => ({
  ...values,
  ...toAppearanceInput({ mediaType, emoji, picture }),
  slug: values.slug.trim(),
  ...localizedFields("name", (key) => values[key].trim()),
  ...localizedFields("description", (key) => values[key].trim()),
});

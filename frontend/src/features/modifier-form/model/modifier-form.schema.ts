import { z } from "zod";
import {
  TOO_MANY_DEFAULTS_MESSAGE,
  type Modifier,
  type ModifierInput,
  type ModifierOption,
} from "@/entities/modifier";
import { LANG_LABEL, type Lang } from "@/shared/config/langs";
import { localizedFields, localizedShape, missingLangs, repeatedLangs } from "@/shared/lib/localized";
import { RULE_MESSAGES, descriptionRule, nameRule, noteRule, positionRule } from "@/shared/lib/schemas";

// «Один», «несколько» и «без ограничения» в форме — это 1, число от 2 и null в API
export const LIMIT_KINDS = ["one", "several", "unlimited"] as const;

export type LimitKind = (typeof LIMIT_KINDS)[number];

const LIMIT_MIN = 2;
const LIMIT_MAX = 100;

// Не больше 9 цифр: столько помещается в поле цены на сервере
const PRICE_PATTERN = /^\d{0,9}$/;

export const MODIFIER_RULE_MESSAGES = {
  limit: `целое число от ${LIMIT_MIN} до ${LIMIT_MAX}`,
  noOptions: "добавьте хотя бы один вариант",
  repeatedOption: "такое название уже есть",
} as const;

const optionSchema = z.object({
  // null — вариант ещё не сохранён
  id: z.string().nullable(),
  // Постоянный ключ строки: у нового варианта id ещё нет, а порядок меняется
  key: z.string(),
  ...localizedShape("name", nameRule),
  componentId: z.string().nullable(),
  // Строка, а не число: пустое поле — это доплата 0
  price: z.string().regex(PRICE_PATTERN, "доплата: целое число от 0"),
  isDefault: z.boolean(),
  isActive: z.boolean(),
  isEnabled: z.boolean(),
});

export type OptionFormValues = z.infer<typeof optionSchema>;

const formShape = z.object({
  ...localizedShape("name", nameRule),
  ...localizedShape("description", descriptionRule),
  note: noteRule,
  position: positionRule,
  isRequired: z.boolean(),
  limitKind: z.enum(LIMIT_KINDS),
  // Пустое поле даёт NaN; число важно только при «несколько», это проверяет isLimitValid
  limitCount: z.number().or(z.nan()),
  isActive: z.boolean(),
  isEnabled: z.boolean(),
  options: z.array(optionSchema).min(1, MODIFIER_RULE_MESSAGES.noOptions),
});

export type ModifierFormValues = z.infer<typeof formShape>;

export const isLimitValid = ({ limitKind, limitCount }: Pick<ModifierFormValues, "limitKind" | "limitCount">) =>
  limitKind !== "several" || (Number.isInteger(limitCount) && limitCount >= LIMIT_MIN && limitCount <= LIMIT_MAX);

const toMaxSelect = ({ limitKind, limitCount }: Pick<ModifierFormValues, "limitKind" | "limitCount">) =>
  limitKind === "unlimited" ? null : limitKind === "one" ? 1 : limitCount;

// Сразу выбранных вариантов больше, чем покупателю можно выбрать
export const hasTooManyDefaults = (values: ModifierFormValues) => {
  const maxSelect = toMaxSelect(values);
  return maxSelect !== null && values.options.filter((option) => option.isDefault).length > maxSelect;
};

// requiredLangs — включённые на сайте языки: на них название модификатора обязательно.
// У варианта обязательно только название на defaultLang: «300 мл» незачем вводить трижды.
// Одинаковых названий быть не должно ни на одном из этих языков: покупатель не отличит варианты
export const createModifierFormSchema = (requiredLangs: readonly Lang[], defaultLang: Lang) =>
  formShape.superRefine((values, ctx) => {
    for (const lang of missingLangs(values, "name", requiredLangs)) {
      ctx.addIssue({ code: "custom", path: [`name${lang}`], message: RULE_MESSAGES.nameRequired });
    }
    if (!isLimitValid(values)) {
      ctx.addIssue({ code: "custom", path: ["limitCount"], message: MODIFIER_RULE_MESSAGES.limit });
    }
    values.options.forEach((option, index) => {
      const addNameIssue = (lang: Lang, message: string) =>
        ctx.addIssue({
          code: "custom",
          path: ["options", index, `name${lang}`],
          message: `вариант ${index + 1}, название ${LANG_LABEL[lang]}: ${message}`,
        });

      for (const lang of missingLangs(option, "name", [defaultLang])) addNameIssue(lang, RULE_MESSAGES.nameRequired);
      for (const lang of repeatedLangs(values.options, index, "name", requiredLangs)) {
        addNameIssue(lang, MODIFIER_RULE_MESSAGES.repeatedOption);
      }
    });
    if (hasTooManyDefaults(values)) {
      ctx.addIssue({ code: "custom", path: ["options"], message: TOO_MANY_DEFAULTS_MESSAGE });
    }
  });

let createdOptions = 0;

export const createOption = (): OptionFormValues => {
  createdOptions += 1;
  return {
    id: null,
    key: `new-${createdOptions}`,
    ...localizedFields("name", () => ""),
    componentId: null,
    price: "",
    isDefault: false,
    isActive: true,
    isEnabled: true,
  };
};

const toOptionValues = (option: ModifierOption): OptionFormValues => ({
  id: option.id,
  key: option.id,
  ...localizedFields("name", (key) => option[key]),
  componentId: option.componentId,
  price: option.price === 0 ? "" : String(option.price),
  isDefault: option.isDefault,
  isActive: option.isActive,
  isEnabled: option.isEnabled,
});

export const toFormValues = (modifier: Modifier | undefined, defaultPosition: number): ModifierFormValues =>
  modifier
    ? {
        ...localizedFields("name", (key) => modifier[key]),
        ...localizedFields("description", (key) => modifier[key] ?? ""),
        note: modifier.note ?? "",
        position: modifier.position,
        isRequired: modifier.isRequired,
        limitKind: modifier.maxSelect === null ? "unlimited" : modifier.maxSelect === 1 ? "one" : "several",
        limitCount: modifier.maxSelect === null || modifier.maxSelect === 1 ? LIMIT_MIN : modifier.maxSelect,
        isActive: modifier.isActive,
        isEnabled: modifier.isEnabled,
        options: modifier.options.map(toOptionValues),
      }
    : {
        ...localizedFields("name", () => ""),
        ...localizedFields("description", () => ""),
        note: "",
        position: defaultPosition,
        isRequired: false,
        limitKind: "one",
        limitCount: LIMIT_MIN,
        isActive: true,
        isEnabled: true,
        options: [createOption()],
      };

// Пустые описание и заметку сервер хранит как null
export const toModifierInput = ({ limitKind, limitCount, options, ...values }: ModifierFormValues): ModifierInput => ({
  ...values,
  ...localizedFields("name", (key) => values[key].trim()),
  ...localizedFields("description", (key) => values[key].trim()),
  note: values.note.trim(),
  maxSelect: toMaxSelect({ limitKind, limitCount }),
  options: options.map(({ id, key: _key, price, ...option }) => ({
    ...option,
    ...localizedFields("name", (key) => option[key].trim()),
    id: id ?? undefined,
    price: Number(price),
  })),
});

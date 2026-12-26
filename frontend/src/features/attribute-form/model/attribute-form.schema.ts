import { z } from "zod";
import {
  attributeTypeSchema,
  hasValues,
  type Attribute,
  type AttributeInput,
  type AttributeValue,
} from "@/entities/attribute";
import { LANGS, LANG_LABEL, type Lang } from "@/shared/config/langs";
import { DEFAULT_COLOR } from "@/shared/lib/color";
import { localizedFields, localizedKeys, localizedShape, missingLangs } from "@/shared/lib/localized";
import { RULE_MESSAGES, nameRule, noteRule, positionRule } from "@/shared/lib/schemas";

const UNIT_MAX_LENGTH = 20;
const VALUES_MAX = 200;

export const ATTRIBUTE_RULE_MESSAGES = {
  unitTooLong: `не длиннее ${UNIT_MAX_LENGTH} символов`,
  noValues: "добавьте хотя бы одно",
  tooManyValues: `не больше ${VALUES_MAX}`,
} as const;

// Правила значений и единицы зависят от типа, поэтому их проверяет superRefine
const valueSchema = z.object({
  // null — значение ещё не сохранено
  id: z.string().nullable(),
  // Постоянный ключ строки: у нового значения id ещё нет, а порядок меняется
  key: z.string(),
  ...localizedShape("name", z.string()),
  color: z.string(),
});

export type ValueFormValues = z.infer<typeof valueSchema>;

const formShape = z.object({
  ...localizedShape("name", nameRule),
  note: noteRule,
  type: attributeTypeSchema,
  ...localizedShape("unit", z.string()),
  position: positionRule,
  isFilterable: z.boolean(),
  isEnabled: z.boolean(),
  values: z.array(valueSchema),
  // Набрано в поле «добавить значения», но ещё не добавлено
  newValue: z.string(),
});

export type AttributeFormValues = z.infer<typeof formShape>;

let createdValues = 0;

const createValue = (name: string, defaultLang: Lang): ValueFormValues => {
  createdValues += 1;
  return {
    id: null,
    key: `new-${createdValues}`,
    ...localizedFields("name", (_, lang) => (lang === defaultLang ? name : "")),
    color: DEFAULT_COLOR,
  };
};

// Новые названия из строки «40, 41, 42»: без пустых и без тех, что уже есть в списке
const parseNewNames = ({ values, newValue }: AttributeFormValues, defaultLang: Lang) => {
  const known = new Set(values.map((value) => value[`name${defaultLang}`].trim().toLowerCase()));

  return newValue
    .split(",")
    .map((name) => name.trim())
    .filter((name) => {
      const key = name.toLowerCase();
      if (!key || known.has(key)) return false;
      known.add(key);
      return true;
    });
};

// Список вместе с набранным: недобавленное значение не должно теряться при сохранении
export const withNewValues = (values: AttributeFormValues, defaultLang: Lang) => [
  ...values.values,
  ...parseNewNames(values, defaultLang).map((name) => createValue(name, defaultLang)),
];

// Хотя бы одно значение, и у каждого есть название на языке по умолчанию
export const isValuesReady = (values: AttributeFormValues, defaultLang: Lang) => {
  if (!hasValues(values.type)) return true;
  const count = values.values.length + parseNewNames(values, defaultLang).length;
  return count > 0 && values.values.every((value) => value[`name${defaultLang}`].trim());
};

// requiredLangs — включённые на сайте языки: на них название атрибута обязательно.
// У значения обязательно только название на defaultLang: «42» незачем вводить трижды
export const createAttributeFormSchema = (requiredLangs: readonly Lang[], defaultLang: Lang) =>
  formShape.superRefine((values, ctx) => {
    const addIssue = (path: (string | number)[], message: string) => ctx.addIssue({ code: "custom", path, message });

    for (const lang of missingLangs(values, "name", requiredLangs)) {
      addIssue([`name${lang}`], RULE_MESSAGES.nameRequired);
    }

    if (values.type === "NUMBER") {
      for (const key of localizedKeys("unit")) {
        if (values[key].trim().length > UNIT_MAX_LENGTH) addIssue([key], ATTRIBUTE_RULE_MESSAGES.unitTooLong);
      }
    }

    if (!hasValues(values.type)) return;

    const newNames = parseNewNames(values, defaultLang);
    const count = values.values.length + newNames.length;
    if (count === 0) addIssue(["newValue"], ATTRIBUTE_RULE_MESSAGES.noValues);
    if (count > VALUES_MAX) addIssue(["newValue"], ATTRIBUTE_RULE_MESSAGES.tooManyValues);
    if (newNames.some((name) => !nameRule.safeParse(name).success)) addIssue(["newValue"], RULE_MESSAGES.nameTooLong);

    values.values.forEach((value, index) => {
      for (const lang of LANGS) {
        const key = `name${lang}` as const;
        const isMissing = lang === defaultLang && !value[key].trim();
        if (!isMissing && nameRule.safeParse(value[key]).success) continue;
        addIssue(
          ["values", index, key],
          `значение ${index + 1}, ${LANG_LABEL[lang]}: ${isMissing ? RULE_MESSAGES.nameRequired : RULE_MESSAGES.nameTooLong}`,
        );
      }
    });
  });

const toValueFormValues = (value: AttributeValue): ValueFormValues => ({
  id: value.id,
  key: value.id,
  ...localizedFields("name", (key) => value[key]),
  color: value.color ?? DEFAULT_COLOR,
});

export const toFormValues = (attribute: Attribute | undefined, defaultPosition: number): AttributeFormValues => ({
  ...localizedFields("name", (key) => attribute?.[key] ?? ""),
  ...localizedFields("unit", (key) => attribute?.[key] ?? ""),
  note: attribute?.note ?? "",
  type: attribute?.type ?? "LIST",
  position: attribute?.position ?? defaultPosition,
  isFilterable: attribute?.isFilterable ?? true,
  isEnabled: attribute?.isEnabled ?? true,
  values: attribute?.values.map(toValueFormValues) ?? [],
  newValue: "",
});

// Пустые заметку и единицу сервер хранит как null
export const toAttributeInput = (values: AttributeFormValues, defaultLang: Lang): Omit<AttributeInput, "type"> => ({
  ...localizedFields("name", (key) => values[key].trim()),
  ...localizedFields("unit", (key) => (values.type === "NUMBER" ? values[key].trim() : "")),
  note: values.note.trim(),
  position: values.position,
  isFilterable: values.isFilterable,
  isEnabled: values.isEnabled,
  values: hasValues(values.type)
    ? withNewValues(values, defaultLang).map((value) => ({
        id: value.id ?? undefined,
        ...localizedFields("name", (key) => value[key].trim()),
        color: values.type === "COLOR" ? value.color : null,
      }))
    : [],
});

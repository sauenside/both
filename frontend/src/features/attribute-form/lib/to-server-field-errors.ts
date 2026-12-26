import { VALUE_IN_USE_MESSAGE } from "@/entities/attribute";
import { createServerFieldErrors, sameFields } from "@/shared/lib/form";
import { localizedFields, localizedKeys } from "@/shared/lib/localized";
import { RULE_MESSAGES } from "@/shared/lib/schemas";
import { ATTRIBUTE_RULE_MESSAGES, type AttributeFormValues } from "../model/attribute-form.schema";

type FormField = keyof AttributeFormValues;

// Ошибки полей из ответа API: { поле формы атрибута: текст }, тексты те же, что у правил формы
export const toServerFieldErrors = createServerFieldErrors<FormField>({
  fields: {
    ...sameFields([...localizedKeys("name"), ...localizedKeys("unit"), "note", "position"]),
    // Ошибка всего списка показывается у поля, которым его пополняют
    values: "newValue",
  },
  fieldMessages: {
    ...localizedFields("name", () => RULE_MESSAGES.nameRequired),
    ...localizedFields("unit", () => ATTRIBUTE_RULE_MESSAGES.unitTooLong),
    note: RULE_MESSAGES.noteTooLong,
    position: RULE_MESSAGES.position,
    newValue: ATTRIBUTE_RULE_MESSAGES.noValues,
  },
  codeMessages: {
    ATTRIBUTE_VALUE_IN_USE: { newValue: VALUE_IN_USE_MESSAGE },
  },
});

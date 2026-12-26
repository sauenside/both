import {
  OPTION_COMPONENT_NOT_FOUND_MESSAGE,
  REPEATED_OPTION_NAME_MESSAGE,
  TOO_MANY_DEFAULTS_MESSAGE,
} from "@/entities/modifier";
import { createServerFieldErrors, sameFields } from "@/shared/lib/form";
import { localizedFields, localizedKeys } from "@/shared/lib/localized";
import { RULE_MESSAGES } from "@/shared/lib/schemas";
import { MODIFIER_RULE_MESSAGES, type ModifierFormValues } from "../model/modifier-form.schema";

type FormField = keyof ModifierFormValues;

// Ошибки полей из ответа API: { поле формы модификатора: текст }, тексты те же, что у правил формы
export const toServerFieldErrors = createServerFieldErrors<FormField>({
  fields: {
    ...sameFields([...localizedKeys("name"), ...localizedKeys("description"), "note", "position", "options"]),
    maxSelect: "limitCount",
  },
  fieldMessages: {
    ...localizedFields("name", () => RULE_MESSAGES.nameRequired),
    note: RULE_MESSAGES.noteTooLong,
    position: RULE_MESSAGES.position,
    limitCount: MODIFIER_RULE_MESSAGES.limit,
  },
  codeMessages: {
    MODIFIER_TOO_MANY_DEFAULTS: { options: TOO_MANY_DEFAULTS_MESSAGE },
    MODIFIER_REPEATED_OPTION_NAME: { options: REPEATED_OPTION_NAME_MESSAGE },
    MODIFIER_COMPONENT_NOT_FOUND: { options: OPTION_COMPONENT_NOT_FOUND_MESSAGE },
  },
});

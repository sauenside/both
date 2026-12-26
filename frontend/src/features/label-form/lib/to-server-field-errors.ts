import { createServerFieldErrors, sameFields } from "@/shared/lib/form";
import { localizedFields, localizedKeys } from "@/shared/lib/localized";
import { RULE_MESSAGES } from "@/shared/lib/schemas";
import { LABEL_RULE_MESSAGES, type LabelFormValues } from "../model/label-form.schema";

type FormField = keyof LabelFormValues;

// Ошибки полей из ответа API: { поле формы метки: текст }, тексты те же, что у правил формы
export const toServerFieldErrors = createServerFieldErrors<FormField>({
  fields: sameFields([...localizedKeys("name"), "position", "color", "emoji"]),
  fieldMessages: {
    ...localizedFields("name", () => RULE_MESSAGES.nameRequired),
    position: RULE_MESSAGES.position,
    ...LABEL_RULE_MESSAGES,
  },
});

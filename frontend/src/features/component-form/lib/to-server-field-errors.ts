import { APPEARANCE_RULE_MESSAGES } from "@/entities/media";
import { createServerFieldErrors, sameFields } from "@/shared/lib/form";
import { localizedFields, localizedKeys } from "@/shared/lib/localized";
import { RULE_MESSAGES } from "@/shared/lib/schemas";
import type { ComponentFormValues } from "../model/component-form.schema";

type FormField = keyof ComponentFormValues;

// Ошибки полей из ответа API: { поле формы компонента: текст }, тексты те же, что у правил формы
export const toServerFieldErrors = createServerFieldErrors<FormField>({
  fields: {
    ...sameFields([...localizedKeys("name"), ...localizedKeys("description"), "note", "position", "emoji"]),
    // В форме картинка хранится объектом, в API — её id
    pictureId: "picture",
  },
  fieldMessages: {
    ...localizedFields("name", () => RULE_MESSAGES.nameRequired),
    ...localizedFields("description", () => RULE_MESSAGES.descriptionTooLong),
    note: RULE_MESSAGES.noteTooLong,
    position: RULE_MESSAGES.position,
    emoji: APPEARANCE_RULE_MESSAGES.emoji,
    // Только сервер знает, есть ли такая картинка
    picture: "картинка не найдена или не загрузилась, загрузите её заново",
  },
});

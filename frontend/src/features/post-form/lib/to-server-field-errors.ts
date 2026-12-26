import { POST_SLUG_TAKEN_MESSAGE } from "@/entities/post";
import { createServerFieldErrors, sameFields } from "@/shared/lib/form";
import { localizedFields, localizedKeys } from "@/shared/lib/localized";
import { RULE_MESSAGES } from "@/shared/lib/schemas";
import { POST_RULE_MESSAGES, type PostFormValues } from "../model/post-form.schema";

type FormField = keyof PostFormValues;

// Ошибки полей из ответа API: { поле формы публикации: текст }, тексты те же, что у правил формы
export const toServerFieldErrors = createServerFieldErrors<FormField>({
  fields: {
    ...sameFields(["slug", ...localizedKeys("title"), ...localizedKeys("content"), "publishedAt"]),
    // В форме фото хранятся объектами, в API — их id
    pictureIds: "pictures",
  },
  fieldMessages: {
    ...localizedFields("title", () => POST_RULE_MESSAGES.titleRequired),
    slug: RULE_MESSAGES.slugPattern,
    publishedAt: POST_RULE_MESSAGES.date,
    pictures: "фото не найдено или не загрузилось, загрузите его заново",
  },
  codeMessages: {
    POST_SLUG_TAKEN: { slug: POST_SLUG_TAKEN_MESSAGE },
  },
});

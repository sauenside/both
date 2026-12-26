import { createServerFieldErrors, sameFields } from "@/shared/lib/form";
import { REVIEW_RULE_MESSAGES, type ReviewFormValues } from "../model/review-form.schema";

type FormField = keyof ReviewFormValues;

// Ошибки полей из ответа API: { поле формы отзыва: текст }, тексты те же, что у правил формы
export const toServerFieldErrors = createServerFieldErrors<FormField>({
  fields: sameFields(["reply"]),
  fieldMessages: { reply: REVIEW_RULE_MESSAGES.replyTooLong },
});

import { VACANCY_SLUG_TAKEN_MESSAGE } from "@/entities/vacancy";
import { createServerFieldErrors, sameFields } from "@/shared/lib/form";
import { localizedFields, localizedKeys } from "@/shared/lib/localized";
import { RULE_MESSAGES } from "@/shared/lib/schemas";
import { VACANCY_RULE_MESSAGES, type VacancyFormValues } from "../model/vacancy-form.schema";

type FormField = keyof VacancyFormValues;

// Ошибки полей из ответа API: { поле формы вакансии: текст }, тексты те же, что у правил формы
export const toServerFieldErrors = createServerFieldErrors<FormField>({
  fields: sameFields([
    "slug",
    ...localizedKeys("name"),
    ...localizedKeys("description"),
    "position",
    "salaryFrom",
    "salaryTo",
    "contactName",
    "phone",
  ]),
  fieldMessages: {
    ...localizedFields("name", () => RULE_MESSAGES.nameRequired),
    slug: RULE_MESSAGES.slugPattern,
    position: RULE_MESSAGES.position,
    salaryTo: VACANCY_RULE_MESSAGES.salaryRange,
    phone: RULE_MESSAGES.phone,
  },
  codeMessages: {
    VACANCY_SLUG_TAKEN: { slug: VACANCY_SLUG_TAKEN_MESSAGE },
  },
});

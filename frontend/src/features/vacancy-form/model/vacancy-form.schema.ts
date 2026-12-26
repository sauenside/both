import { z } from "zod";
import { employmentTypeSchema, salaryPeriodSchema, type Vacancy, type VacancyInput } from "@/entities/vacancy";
import type { Lang } from "@/shared/config/langs";
import { localizedFields, localizedShape, missingLangs } from "@/shared/lib/localized";
import { RULE_MESSAGES, nameRule, phoneRule, positionRule, slugRule } from "@/shared/lib/schemas";

// Те же границы проверяет сервер
const DESCRIPTION_MAX = 5000;
const CONTACT_NAME_MAX = 100;
const SALARY_DIGITS_MAX = 9;

export const VACANCY_RULE_MESSAGES = {
  descriptionTooLong: `не длиннее ${DESCRIPTION_MAX} символов`,
  salary: `целое число от 1, не длиннее ${SALARY_DIGITS_MAX} цифр`,
  salaryRange: "не меньше, чем в поле «от»",
  contactNameTooLong: `не длиннее ${CONTACT_NAME_MAX} символов`,
} as const;

// Только цифры, пусто — граница не указана
const salaryRule = z
  .string()
  .refine((value) => value === "" || (Number(value) >= 1 && value.length <= SALARY_DIGITS_MAX), {
    message: VACANCY_RULE_MESSAGES.salary,
  });

const formShape = z.object({
  slug: slugRule,
  // true, пока адрес не меняли вручную: тогда он собирается из русского названия
  slugAuto: z.boolean(),
  ...localizedShape("name", nameRule),
  ...localizedShape("description", z.string().max(DESCRIPTION_MAX, VACANCY_RULE_MESSAGES.descriptionTooLong)),
  position: positionRule,
  employmentType: employmentTypeSchema,
  salaryFrom: salaryRule,
  salaryTo: salaryRule,
  salaryPeriod: salaryPeriodSchema,
  contactName: z.string().max(CONTACT_NAME_MAX, VACANCY_RULE_MESSAGES.contactNameTooLong),
  phone: phoneRule,
  isEnabled: z.boolean(),
});

export type VacancyFormValues = z.infer<typeof formShape>;

export const isSalaryRangeValid = ({ salaryFrom, salaryTo }: Pick<VacancyFormValues, "salaryFrom" | "salaryTo">) =>
  !salaryFrom || !salaryTo || Number(salaryTo) >= Number(salaryFrom);

// requiredLangs — включённые на сайте языки: на них название обязательно, на остальных может быть пустым
export const createVacancyFormSchema = (requiredLangs: readonly Lang[]) =>
  formShape.superRefine((values, ctx) => {
    for (const lang of missingLangs(values, "name", requiredLangs)) {
      ctx.addIssue({ code: "custom", path: [`name${lang}`], message: RULE_MESSAGES.nameRequired });
    }
    if (!isSalaryRangeValid(values)) {
      ctx.addIssue({ code: "custom", path: ["salaryTo"], message: VACANCY_RULE_MESSAGES.salaryRange });
    }
  });

export const toFormValues = (vacancy: Vacancy | undefined, defaultPosition: number): VacancyFormValues => ({
  slug: vacancy?.slug ?? "",
  slugAuto: !vacancy,
  ...localizedFields("name", (key) => vacancy?.[key] ?? ""),
  ...localizedFields("description", (key) => vacancy?.[key] ?? ""),
  position: vacancy?.position ?? defaultPosition,
  employmentType: vacancy?.employmentType ?? "FULL_TIME",
  salaryFrom: String(vacancy?.salaryFrom ?? ""),
  salaryTo: String(vacancy?.salaryTo ?? ""),
  salaryPeriod: vacancy?.salaryPeriod ?? "MONTH",
  contactName: vacancy?.contactName ?? "",
  phone: vacancy?.phone ?? "",
  isEnabled: vacancy?.isEnabled ?? true,
});

const toSalary = (value: string) => (value ? Number(value) : null);

// Незаполненное сервер хранит как null
export const toVacancyInput = ({ slugAuto: _slugAuto, ...values }: VacancyFormValues): VacancyInput => ({
  ...values,
  slug: values.slug.trim(),
  ...localizedFields("name", (key) => values[key].trim()),
  ...localizedFields("description", (key) => values[key].trim()),
  salaryFrom: toSalary(values.salaryFrom),
  salaryTo: toSalary(values.salaryTo),
  contactName: values.contactName.trim() || null,
  phone: values.phone.trim(),
});

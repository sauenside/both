import type { ApiErrorMessages } from "@/shared/api/schemas";
import { employmentTypeSchema, salaryPeriodSchema, type EmploymentType, type SalaryPeriod } from "./schemas";

type Forms = [one: string, few: string, many: string];

// Склонения для plural(): «1 вакансия», «2 вакансии», «5 вакансий»
export const VACANCY_NOUNS: { nominative: Forms; accusative: Forms } = {
  nominative: ["вакансия", "вакансии", "вакансий"],
  accusative: ["вакансию", "вакансии", "вакансий"],
};

export const EMPLOYMENT_TYPES = employmentTypeSchema.options;

export const EMPLOYMENT_TYPE_LABEL: Record<EmploymentType, string> = {
  FULL_TIME: "полный день",
  PART_TIME: "подработка",
  TEMPORARY: "временная",
  INTERNSHIP: "стажировка",
};

export const SALARY_PERIODS = salaryPeriodSchema.options;

export const SALARY_PERIOD_LABEL: Record<SalaryPeriod, string> = {
  HOUR: "за час",
  SHIFT: "за смену",
  MONTH: "за месяц",
};

export const VACANCY_NOT_FOUND_MESSAGE = "вакансия не найдена, возможно, её уже удалили";

export const VACANCY_SLUG_TAKEN_MESSAGE = "этот адрес уже занят другой вакансией";

export const VACANCY_ERROR_MESSAGES: ApiErrorMessages = {
  VACANCY_NOT_FOUND: VACANCY_NOT_FOUND_MESSAGE,
  VACANCY_SLUG_TAKEN: VACANCY_SLUG_TAKEN_MESSAGE,
};

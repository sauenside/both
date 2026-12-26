// Модель
export {
  employmentTypeSchema,
  salaryPeriodSchema,
  type Vacancy,
  type VacancyInput,
} from "./model/schemas";
export {
  EMPLOYMENT_TYPES,
  EMPLOYMENT_TYPE_LABEL,
  SALARY_PERIODS,
  SALARY_PERIOD_LABEL,
  VACANCY_ERROR_MESSAGES,
  VACANCY_NOT_FOUND_MESSAGE,
  VACANCY_NOUNS,
  VACANCY_SLUG_TAKEN_MESSAGE,
} from "./model/vacancy.config";
export { salaryLabel } from "./model/salary-label";

// API
export * from "./api";

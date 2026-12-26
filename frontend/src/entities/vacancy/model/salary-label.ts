import { formatMoney, formatNumber } from "@/shared/lib/formatters";
import { SALARY_PERIOD_LABEL } from "./vacancy.config";
import type { Vacancy } from "./schemas";

type Salary = Pick<Vacancy, "salaryFrom" | "salaryTo" | "salaryPeriod">;

const amountLabel = ({ salaryFrom, salaryTo }: Salary) => {
  if (salaryFrom === null) return salaryTo === null ? undefined : `до ${formatMoney(salaryTo)}`;
  if (salaryTo === null) return `от ${formatMoney(salaryFrom)}`;
  return salaryFrom === salaryTo ? formatMoney(salaryTo) : `от ${formatNumber(salaryFrom)} до ${formatMoney(salaryTo)}`;
};

// Зарплата: «от 250 000 до 300 000 ₸» и отдельно «за месяц»; не указана — «по договорённости» без срока
export const salaryLabel = (salary: Salary) => {
  const amount = amountLabel(salary);
  return amount
    ? { amount, period: SALARY_PERIOD_LABEL[salary.salaryPeriod] }
    : { amount: "по договорённости", period: undefined };
};

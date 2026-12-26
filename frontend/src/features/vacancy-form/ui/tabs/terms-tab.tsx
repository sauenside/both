import { useStore } from "@tanstack/react-form";
import { EMPLOYMENT_TYPES, EMPLOYMENT_TYPE_LABEL, SALARY_PERIODS, SALARY_PERIOD_LABEL } from "@/entities/vacancy";
import { Input } from "@/shared/ui/controls/input";
import { Segmented } from "@/shared/ui/controls/segmented";
import { Field } from "@/shared/ui/form/field";
import { FieldRow } from "@/shared/ui/form/field-row";
import { Hint } from "@/shared/ui/primitives/hint";
import type { VacancyForm } from "../../model/use-vacancy-form";

const EMPLOYMENT_OPTIONS = EMPLOYMENT_TYPES.map((value) => ({ value, label: EMPLOYMENT_TYPE_LABEL[value] }));

const PERIOD_OPTIONS = SALARY_PERIODS.map((value) => ({ value, label: SALARY_PERIOD_LABEL[value] }));

const SALARY_FIELDS = [
  { name: "salaryFrom", label: "зарплата от, ₸", placeholder: "например, 250000" },
  { name: "salaryTo", label: "зарплата до, ₸", placeholder: "например, 300000" },
] as const;

// Занятость и зарплата
export const TermsTab = ({ form }: { form: VacancyForm }) => {
  const hasSalary = useStore(form.store, ({ values }) => values.salaryFrom !== "" || values.salaryTo !== "");

  return (
    <>
      <form.Field name="employmentType">
        {(field) => (
          <Field label="занятость">
            <Segmented
              options={EMPLOYMENT_OPTIONS}
              value={field.state.value}
              onChange={(value) => field.handleChange(value)}
            />
          </Field>
        )}
      </form.Field>

      <FieldRow>
        {SALARY_FIELDS.map(({ name, label, placeholder }) => (
          <form.Field key={name} name={name}>
            {(field) => (
              <Field label={label} htmlFor={`vacancy-${name}`}>
                <Input
                  id={`vacancy-${name}`}
                  inputMode="numeric"
                  value={field.state.value}
                  placeholder={placeholder}
                  invalid={field.state.meta.errors.length > 0}
                  onChange={(event) => field.handleChange(event.target.value.replace(/\D/g, ""))}
                />
              </Field>
            )}
          </form.Field>
        ))}
      </FieldRow>

      {hasSalary ? (
        <form.Field name="salaryPeriod">
          {(field) => (
            <Field label="зарплата указана">
              <Segmented
                options={PERIOD_OPTIONS}
                value={field.state.value}
                onChange={(value) => field.handleChange(value)}
              />
            </Field>
          )}
        </form.Field>
      ) : (
        <Hint>можно заполнить одно поле, а если оба пустые, на сайте будет «по договорённости»</Hint>
      )}
    </>
  );
};

import { useStore } from "@tanstack/react-form";
import { WEEKDAYS, WEEKDAY_LABEL } from "@/entities/business";
import { INCOMPLETE_DATE } from "@/shared/lib/date-input";
import { Button } from "@/shared/ui/controls/button";
import { DateTimeInput } from "@/shared/ui/controls/date-time-input";
import { Field } from "@/shared/ui/form/field";
import { FormActions } from "@/shared/ui/form/form-actions";
import { Hint } from "@/shared/ui/primitives/hint";
import type { DayFormValues } from "../../model/business-form.schema";
import type { BusinessForm } from "../../model/use-business-form";
import "./schedule-tab.css";

const DAY_FIELDS = ["opensAt", "closesAt"] as const;

// Что получится из введённого времени; обычный рабочий день пояснения не требует
const dayHint = ({ opensAt, closesAt }: DayFormValues) => {
  if (!opensAt && !closesAt) return "выходной";
  if (!opensAt || !closesAt || [opensAt, closesAt].includes(INCOMPLETE_DATE)) return undefined;
  if (opensAt === closesAt) return "круглосуточно";
  return closesAt < opensAt ? "до следующего дня" : undefined;
};

// Часы работы на каждый день недели
export const ScheduleTab = ({ form }: { form: BusinessForm }) => {
  const schedule = useStore(form.store, (state) => state.values.schedule);

  return (
    <>
      <Hint>день без времени выходной, а одинаковое начало и конец означают круглосуточно</Hint>

      {WEEKDAYS.map((weekday, index) => (
        <Field
          key={weekday}
          label={WEEKDAY_LABEL[weekday]}
          htmlFor={`business-${weekday}-opensAt`}
          hint={dayHint(schedule[index])}
        >
          <div className="time-range">
            {DAY_FIELDS.map((name) => (
              <form.Field key={name} name={`schedule[${index}].${name}`}>
                {(field) => (
                  <DateTimeInput
                    id={`business-${weekday}-${name}`}
                    timeOnly
                    value={field.state.value}
                    invalid={field.state.meta.errors.length > 0}
                    onChange={(value) => field.handleChange(value)}
                  />
                )}
              </form.Field>
            ))}
          </div>
        </Field>
      ))}

      <FormActions>
        <Button onClick={() => form.setFieldValue("schedule", ([monday]) => WEEKDAYS.map(() => monday))}>
          все дни как понедельник
        </Button>
      </FormActions>
    </>
  );
};

import { DateTimeInput } from "@/shared/ui/controls/date-time-input";
import { Field } from "@/shared/ui/form/field";
import { FieldRow } from "@/shared/ui/form/field-row";
import type { ProductForm } from "../../model/use-product-form";

const HOURS_FIELDS = [
  { name: "availableFrom", label: "доступен с", hint: "если не указать, можно заказать весь день" },
  { name: "availableUntil", label: "доступен до", hint: "если раньше начала, то до этого времени на следующий день" },
] as const;

// Часы, в которые товар можно заказать
export const HoursFields = ({ form }: { form: ProductForm }) => (
  <FieldRow>
    {HOURS_FIELDS.map(({ name, label, hint }) => (
      <form.Field key={name} name={name}>
        {(field) => (
          <Field label={label} htmlFor={`product-${name}`} hint={hint}>
            <DateTimeInput
              id={`product-${name}`}
              timeOnly
              value={field.state.value}
              invalid={field.state.meta.errors.length > 0}
              onChange={(value) => field.handleChange(value)}
            />
          </Field>
        )}
      </form.Field>
    ))}
  </FieldRow>
);

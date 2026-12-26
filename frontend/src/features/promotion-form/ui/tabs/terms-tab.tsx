import { DISCOUNT_TYPES, DISCOUNT_TYPE_LABEL } from "@/entities/promotion";
import { DateTimeInput } from "@/shared/ui/controls/date-time-input";
import { Input } from "@/shared/ui/controls/input";
import { Segmented } from "@/shared/ui/controls/segmented";
import { Field } from "@/shared/ui/form/field";
import { FieldRow } from "@/shared/ui/form/field-row";
import type { PromotionForm } from "../../model/use-promotion-form";

const DISCOUNT_OPTIONS = DISCOUNT_TYPES.map((value) => ({ value, label: DISCOUNT_TYPE_LABEL[value] }));

const PERIOD_FIELDS = [
  { name: "startsAt", label: "начало", hint: "если не указать, начнётся сразу" },
  { name: "endsAt", label: "окончание", hint: "если не указать, будет идти без срока" },
] as const;

// Какая скидка и когда действует
export const TermsTab = ({ form }: { form: PromotionForm }) => (
  <>
    <form.Field name="discountType">
      {(type) => (
        <>
          <Field label="скидка">
            <Segmented
              options={DISCOUNT_OPTIONS}
              value={type.state.value}
              onChange={(value) => type.handleChange(value)}
            />
          </Field>

          {type.state.value !== "NONE" && (
            <form.Field name="discountValue">
              {(field) => (
                <Field
                  label={type.state.value === "PERCENT" ? "размер, %" : "размер, ₸"}
                  htmlFor="promotion-discount"
                >
                  <Input
                    id="promotion-discount"
                    inputMode="numeric"
                    value={field.state.value}
                    placeholder={type.state.value === "PERCENT" ? "например, 10" : "например, 500"}
                    invalid={field.state.meta.errors.length > 0}
                    onChange={(event) => field.handleChange(event.target.value.replace(/\D/g, ""))}
                  />
                </Field>
              )}
            </form.Field>
          )}
        </>
      )}
    </form.Field>

    <FieldRow>
      {PERIOD_FIELDS.map(({ name, label, hint }) => (
        <form.Field key={name} name={name}>
          {(field) => (
            <Field label={label} htmlFor={`promotion-${name}`} hint={hint}>
              <DateTimeInput
                id={`promotion-${name}`}
                value={field.state.value}
                invalid={field.state.meta.errors.length > 0}
                onChange={(value) => field.handleChange(value)}
              />
            </Field>
          )}
        </form.Field>
      ))}
    </FieldRow>
  </>
);

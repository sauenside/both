import { AttributeValuePicker, hasValues, type AttributeOption } from "@/entities/attribute";
import { nameWithNote, pickLocalized } from "@/shared/lib/localized";
import { Checkbox } from "@/shared/ui/controls/checkbox";
import { Input } from "@/shared/ui/controls/input";
import { Segmented } from "@/shared/ui/controls/segmented";
import { Field } from "@/shared/ui/form/field";
import { EMPTY_ATTRIBUTE, type AttributeFormValues } from "../../model/product-form.schema";
import type { ProductForm } from "../../model/use-product-form";

const ANSWER_OPTIONS = [
  { value: "unset", label: "не указано" },
  { value: "yes", label: "да" },
  { value: "no", label: "нет" },
] as const;

type Answer = (typeof ANSWER_OPTIONS)[number]["value"];

const toAnswer = (value: boolean | null): Answer => (value === null ? "unset" : value ? "yes" : "no");

const fromAnswer = (answer: Answer) => (answer === "unset" ? null : answer === "yes");

type AttributeFieldProps = {
  form: ProductForm;
  attribute: AttributeOption;
  onChange: (attribute: AttributeOption, patch: Partial<AttributeFormValues>) => void;
};

// Одна характеристика: значения из списка, число или «да или нет», смотря какого типа атрибут
export const AttributeField = ({ form, attribute, onChange }: AttributeFieldProps) => {
  const { id, type, isEnabled } = attribute;
  const inputId = `product-attribute-${id}`;

  return (
    <form.Field name={`attributes.${id}`}>
      {(field) => {
        const value = field.state.value ?? EMPTY_ATTRIBUTE;
        const canSelect = hasValues(type) && value.valueIds.length > 0;

        return (
          <Field
            label={[nameWithNote(attribute), pickLocalized(attribute, "unit")].filter(Boolean).join(", ")}
            htmlFor={type === "NUMBER" ? inputId : undefined}
            hint={isEnabled ? undefined : "атрибут скрыт, покупатели увидят его, только если выбирают сами"}
            aside={
              canSelect && (
                <Checkbox
                  label="покупатель выбирает"
                  checked={value.isSelectable}
                  onChange={() => onChange(attribute, { isSelectable: !value.isSelectable })}
                />
              )
            }
          >
            {hasValues(type) && (
              <AttributeValuePicker
                attribute={attribute}
                value={value.valueIds}
                onChange={(valueIds) => onChange(attribute, { valueIds })}
              />
            )}

            {type === "NUMBER" && (
              <Input
                id={inputId}
                inputMode="decimal"
                value={value.number}
                placeholder="не указано"
                autoComplete="off"
                invalid={field.state.meta.errors.length > 0}
                onChange={(event) => field.handleChange({ ...value, number: event.target.value })}
              />
            )}

            {type === "BOOLEAN" && (
              <Segmented
                options={ANSWER_OPTIONS}
                value={toAnswer(value.boolean)}
                onChange={(answer) => onChange(attribute, { boolean: fromAnswer(answer) })}
              />
            )}
          </Field>
        );
      }}
    </form.Field>
  );
};

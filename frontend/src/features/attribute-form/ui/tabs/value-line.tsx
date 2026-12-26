import { LANGS, type Lang } from "@/shared/config/langs";
import { ColorInput } from "@/shared/ui/controls/color-input";
import { Input } from "@/shared/ui/controls/input";
import { EditableLine } from "@/shared/ui/form/editable-list";
import type { ValueFormValues } from "../../model/attribute-form.schema";
import type { AttributeForm } from "../../model/use-attribute-form";

type ValueLineProps = {
  form: AttributeForm;
  value: ValueFormValues;
  index: number;
  isLast: boolean;
  isColor: boolean;
  lang: Lang;
  defaultLang: Lang;
};

// Одно значение: название, у цвета ещё и сам цвет, порядок и удаление
export const ValueLine = ({ form, value, index, isLast, isColor, lang, defaultLang }: ValueLineProps) => (
  <EditableLine
    // Поля всех языков смонтированы, виден выбранный: иначе ошибка поля другого языка терялась бы
    field={LANGS.map((other) => (
      <form.Field key={other} name={`values[${index}].name${other}`}>
        {(field) => (
          <Input
            hidden={other !== lang}
            value={field.state.value}
            // Перевода нет: покупатель увидит название на языке по умолчанию
            placeholder={(other !== defaultLang && value[`name${defaultLang}`].trim()) || "название значения"}
            invalid={field.state.meta.errors.length > 0}
            onChange={(event) => field.handleChange(event.target.value)}
          />
        )}
      </form.Field>
    ))}
    valueField={
      isColor && (
        <ColorInput value={value.color} onChange={(color) => form.setFieldValue(`values[${index}].color`, color)} />
      )
    }
    order={{
      isFirst: index === 0,
      isLast,
      onMoveUp: () => form.swapFieldValues("values", index, index - 1),
      onMoveDown: () => form.swapFieldValues("values", index, index + 1),
    }}
    onRemove={() => form.removeFieldValue("values", index)}
  />
);

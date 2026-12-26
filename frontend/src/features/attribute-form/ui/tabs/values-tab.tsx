import { useStore } from "@tanstack/react-form";
import { Plus } from "lucide-react";
import { ICON_SIZE, ICON_STROKE } from "@/shared/config/icon";
import type { Lang } from "@/shared/config/langs";
import { Button } from "@/shared/ui/controls/button";
import { Input } from "@/shared/ui/controls/input";
import { EditableLines } from "@/shared/ui/form/editable-list";
import { Field } from "@/shared/ui/form/field";
import { FieldAction } from "@/shared/ui/form/field-action";
import { LangSwitch } from "@/shared/ui/form/lang-switch";
import { withNewValues } from "../../model/attribute-form.schema";
import type { AttributeForm } from "../../model/use-attribute-form";
import { ValueLine } from "./value-line";

type ValuesTabProps = {
  form: AttributeForm;
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  // На этом языке название значения обязательно, на остальных пустое заменится им
  defaultLang: Lang;
};

// Значения в том порядке, в котором их увидит покупатель
export const ValuesTab = ({ form, lang, onLangChange, defaultLang }: ValuesTabProps) => {
  const values = useStore(form.store, (state) => state.values.values);
  const isColor = useStore(form.store, (state) => state.values.type === "COLOR");

  const addValues = () => {
    form.setFieldValue("values", withNewValues(form.state.values, defaultLang));
    form.setFieldValue("newValue", "");
  };

  return (
    <>
      <form.Field name="newValue">
        {(field) => (
          <Field
            label="добавить значения"
            htmlFor="attribute-new-value"
            hint="можно сразу несколько через запятую, покупатель увидит их в этом же порядке"
          >
            <FieldAction
              action={
                <Button onClick={addValues}>
                  <Plus size={ICON_SIZE.medium} strokeWidth={ICON_STROKE.bold} />
                  добавить
                </Button>
              }
            >
              <Input
                id="attribute-new-value"
                value={field.state.value}
                placeholder={isColor ? "например, чёрный, белый" : "например, 40, 41, 42"}
                invalid={field.state.meta.errors.length > 0}
                onChange={(event) => field.handleChange(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key !== "Enter") return;
                  // Enter добавляет значения, а не отправляет форму
                  event.preventDefault();
                  addValues();
                }}
              />
            </FieldAction>
          </Field>
        )}
      </form.Field>

      {values.length > 0 && (
        <Field
          label={isColor ? "название и цвет" : "значения"}
          aside={
            <LangSwitch
              lang={lang}
              onLangChange={onLangChange}
              getHint={(value) => (value === defaultLang ? "обязательно" : "можно не заполнять")}
            />
          }
        >
          <EditableLines>
            {values.map((value, index) => (
              <ValueLine
                key={value.key}
                form={form}
                value={value}
                index={index}
                isLast={index === values.length - 1}
                isColor={isColor}
                lang={lang}
                defaultLang={defaultLang}
              />
            ))}
          </EditableLines>
        </Field>
      )}
    </>
  );
};

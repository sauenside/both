import { useStore } from "@tanstack/react-form";
import { ATTRIBUTE_TYPE_LABEL, attributeTypeSchema, type AttributeType } from "@/entities/attribute";
import { LANGS, LANG_LABEL, type Lang } from "@/shared/config/langs";
import { Input } from "@/shared/ui/controls/input";
import { Segmented } from "@/shared/ui/controls/segmented";
import { Field } from "@/shared/ui/form/field";
import { LangPanel, LocalizedFields } from "@/shared/ui/form/localized-fields";
import { NoteField } from "@/shared/ui/form/note-field";
import { PositionField } from "@/shared/ui/form/position-field";
import type { AttributeForm } from "../../model/use-attribute-form";

const NAME_PLACEHOLDERS: Record<Lang, string> = {
  Ru: "например, материал",
  Kk: "мысалы, материал",
  En: "for example, material",
};

const TYPE_OPTIONS = attributeTypeSchema.options.map((type) => ({ value: type, label: ATTRIBUTE_TYPE_LABEL[type] }));

const TYPE_HINT: Record<AttributeType, string> = {
  LIST: "готовые варианты словами, например материал: хлопок, лён, шерсть",
  COLOR: "как список, но рядом с названием кружок цвета",
  NUMBER: "число с единицей, например вес: 2 кг",
  BOOLEAN: "есть признак или нет, например водонепроницаемый",
};

type MainTabProps = {
  form: AttributeForm;
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  requiredLangs: readonly Lang[];
  // Атрибут уже создан: у товаров могут быть его значения
  isTypeLocked: boolean;
};

// Название на трёх языках, заметка для себя, тип и место в списке
export const MainTab = ({ form, lang, onLangChange, requiredLangs, isTypeLocked }: MainTabProps) => {
  const type = useStore(form.store, (state) => state.values.type);

  return (
    <>
      <LocalizedFields
        form={form}
        idPrefix="attribute"
        lang={lang}
        onLangChange={onLangChange}
        requiredLangs={requiredLangs}
        namePlaceholders={NAME_PLACEHOLDERS}
      />

      <NoteField
        form={form}
        idPrefix="attribute"
        placeholder="например, для обуви"
        hint="покупатели её не видят, отличает «размер» обуви от «размер» одежды"
      />

      <Field
        label="тип"
        hint={isTypeLocked ? "после создания тип изменить нельзя: у товаров уже могут быть значения" : TYPE_HINT[type]}
      >
        <Segmented
          options={TYPE_OPTIONS}
          value={type}
          disabled={isTypeLocked}
          onChange={(value) => form.setFieldValue("type", value)}
        />
      </Field>

      {type === "NUMBER" &&
        LANGS.map((value) => (
          <LangPanel key={value} value={value} lang={lang}>
            <form.Field name={`unit${value}`}>
              {(field) => (
                <Field
                  label={`единица измерения, ${LANG_LABEL[value]}`}
                  htmlFor={`attribute-unit-${value}`}
                  hint="можно оставить пустой"
                >
                  <Input
                    id={`attribute-unit-${value}`}
                    value={field.state.value}
                    placeholder="например, кг"
                    invalid={field.state.meta.errors.length > 0}
                    onChange={(event) => field.handleChange(event.target.value)}
                  />
                </Field>
              )}
            </form.Field>
          </LangPanel>
        ))}

      <PositionField form={form} idPrefix="attribute" />
    </>
  );
};

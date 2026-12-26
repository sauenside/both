import { ComponentPicker, type ComponentOption } from "@/entities/component";
import { LANGS, type Lang } from "@/shared/config/langs";
import { localizedKeys } from "@/shared/lib/localized";
import { Checkbox } from "@/shared/ui/controls/checkbox";
import { Input } from "@/shared/ui/controls/input";
import { EditableListRow } from "@/shared/ui/form/editable-list";
import { VisibilityPicker } from "@/shared/ui/form/visibility-picker";
import type { OptionFormValues } from "../../model/modifier-form.schema";
import type { ModifierForm } from "../../model/use-modifier-form";

type OptionRowProps = {
  form: ModifierForm;
  option: OptionFormValues;
  index: number;
  isLast: boolean;
  lang: Lang;
  defaultLang: Lang;
};

// Один вариант: сверху название и доплата, под ними компонент, отметка «по умолчанию», видимость и порядок
export const OptionRow = ({ form, option, index, isLast, lang, defaultLang }: OptionRowProps) => {
  const change = (patch: Partial<OptionFormValues>) =>
    form.setFieldValue(`options[${index}]`, (current) => ({ ...current, ...patch }));

  // Название берётся из компонента, пока не введено своё. Поля меняются по отдельности: так с них снимается ошибка
  const changeComponent = (component: ComponentOption | null, previous: ComponentOption | null) => {
    const names = localizedKeys("name").map((key) => {
      const text = option[key].trim();
      return { key, isEmpty: text === "", isOwn: text !== "" && text !== previous?.[key] };
    });
    const hasOwnName = names.some(({ isOwn }) => isOwn);

    change({ componentId: component?.id ?? null });
    names
      // Рядом со своим названием пустой перевод остаётся пустым: перевод компонента мог бы с ним не совпасть
      .filter(({ isEmpty, isOwn }) => !isOwn && !(isEmpty && hasOwnName))
      .forEach(({ key }) => form.setFieldValue(`options[${index}].${key}`, component?.[key] ?? ""));
  };

  const toggleDefault = () => {
    // Выбрать можно только один вариант: новая отметка снимает прежнюю
    if (!option.isDefault && form.getFieldValue("limitKind") === "one") {
      form.setFieldValue("options", (options) =>
        options.map((item) => ({ ...item, isDefault: item.key === option.key })),
      );
      return;
    }
    change({ isDefault: !option.isDefault });
  };

  return (
    <EditableListRow
      // Поля всех языков смонтированы, виден выбранный: иначе ошибка поля другого языка терялась бы
      field={LANGS.map((value) => (
        <form.Field key={value} name={`options[${index}].name${value}`}>
          {(field) => (
            <Input
              hidden={value !== lang}
              value={field.state.value}
              // Перевода нет: покупатель увидит название на языке по умолчанию
              placeholder={(value !== defaultLang && option[`name${defaultLang}`].trim()) || "например, 300 мл"}
              invalid={field.state.meta.errors.length > 0}
              onChange={(event) => field.handleChange(event.target.value)}
            />
          )}
        </form.Field>
      ))}
      valueField={
        <form.Field name={`options[${index}].price`}>
          {(field) => (
            <Input
              inputMode="numeric"
              value={field.state.value}
              placeholder="0"
              invalid={field.state.meta.errors.length > 0}
              onChange={(event) => field.handleChange(event.target.value.replace(/\D/g, ""))}
            />
          )}
        </form.Field>
      }
      extraField={<ComponentPicker value={option.componentId} onChange={changeComponent} />}
      order={{
        isFirst: index === 0,
        isLast,
        onMoveUp: () => form.swapFieldValues("options", index, index - 1),
        onMoveDown: () => form.swapFieldValues("options", index, index + 1),
      }}
      onRemove={() => form.removeFieldValue("options", index)}
    >
      <Checkbox label="по умолчанию" checked={option.isDefault} onChange={toggleDefault} />
      <VisibilityPicker value={option} onChange={change} />
    </EditableListRow>
  );
};

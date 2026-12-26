import { useStore } from "@tanstack/react-form";
import type { ComponentOption } from "@/entities/component";
import { selectionLabel, type ModifierChoice } from "@/entities/modifier";
import { TEXT_CASE } from "@/shared/config/text-case";
import { formatText } from "@/shared/lib/formatters";
import { nameWithNote, searchText } from "@/shared/lib/localized";
import { EditableList } from "@/shared/ui/form/editable-list";
import { Field } from "@/shared/ui/form/field";
import { Dropdown, MenuItem, MenuOptions } from "@/shared/ui/overlays/dropdown";
import type { ProductForm } from "../../model/use-product-form";
import { ModifierRow } from "./modifier-row";

type ModifiersTabProps = {
  form: ProductForm;
  options: ModifierChoice[];
  // Все компоненты: из них берутся те, что есть в составе
  components: ComponentOption[];
};

// Что покупатель выбирает к товару, в том порядке, в котором он это увидит
export const ModifiersTab = ({ form, options, components }: ModifiersTabProps) => {
  const rows = useStore(form.store, (state) => state.values.modifiers);
  const composition = useStore(form.store, (state) => state.values.components);
  const notAdded = options.filter(({ id }) => !rows.some(({ modifierId }) => modifierId === id));
  const composed = composition.flatMap(({ componentId }) => components.find(({ id }) => id === componentId) ?? []);

  return (
    <>
      <Field
        label="добавить модификатор"
        hint={
          composed.length > 0
            ? "если выбор заменяет часть состава, например другое молоко вместо обычного, укажите, что именно"
            : "например, объём или сироп: покупатель выбирает их к товару, доплата указана у вариантов"
        }
      >
        <Dropdown label="выберите модификатор" variant="block">
          {() => (
            <MenuOptions
              options={notAdded}
              getText={searchText}
              placeholder="найти модификатор"
              emptyText={
                options.length === 0
                  ? "модификаторов пока нет, создайте их в разделе «Модификаторы»"
                  : "все модификаторы уже добавлены"
              }
            >
              {(option) => (
                <MenuItem
                  key={option.id}
                  hint={option.isEnabled ? selectionLabel(option) : "скрыт"}
                  onClick={() => form.pushFieldValue("modifiers", { modifierId: option.id, replacedComponentId: null })}
                >
                  {nameWithNote(option)}
                </MenuItem>
              )}
            </MenuOptions>
          )}
        </Dropdown>
      </Field>

      {rows.length > 0 && (
        <EditableList title={formatText("модификаторы товара", TEXT_CASE.label)}>
          {rows.map((row, index) => {
            const modifier = options.find(({ id }) => id === row.modifierId);

            return (
              modifier && (
                <ModifierRow
                  key={row.modifierId}
                  form={form}
                  row={row}
                  modifier={modifier}
                  components={composed}
                  index={index}
                  isLast={index === rows.length - 1}
                />
              )
            );
          })}
        </EditableList>
      )}
    </>
  );
};

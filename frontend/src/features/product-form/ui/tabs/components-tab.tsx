import { useStore } from "@tanstack/react-form";
import { ComponentMenu, type ComponentOption } from "@/entities/component";
import { TEXT_CASE } from "@/shared/config/text-case";
import { formatText } from "@/shared/lib/formatters";
import { EditableList } from "@/shared/ui/form/editable-list";
import { Field } from "@/shared/ui/form/field";
import { Dropdown } from "@/shared/ui/overlays/dropdown";
import { createComponent } from "../../model/product-form.schema";
import type { ProductForm } from "../../model/use-product-form";
import { ComponentRow } from "./component-row";

type ComponentsTabProps = {
  form: ProductForm;
  options: ComponentOption[];
};

// Из чего состоит товар, в том порядке, в котором состав увидит покупатель
export const ComponentsTab = ({ form, options }: ComponentsTabProps) => {
  const rows = useStore(form.store, (state) => state.values.components);
  const notAdded = options.filter(({ id }) => !rows.some(({ componentId }) => componentId === id));

  return (
    <>
      <Field
        label="добавить в состав"
        hint="количество можно не указывать, а от отмеченного «Можно убрать» покупатель сможет отказаться"
      >
        <Dropdown label="выберите компонент" variant="block">
          {() => (
            <ComponentMenu
              options={notAdded}
              emptyText={
                options.length === 0
                  ? "компонентов пока нет, создайте их в разделе «Компоненты»"
                  : "все компоненты уже в составе"
              }
              onSelect={({ id }) => form.pushFieldValue("components", createComponent(id, rows.at(-1)))}
            />
          )}
        </Dropdown>
      </Field>

      {rows.length > 0 && (
        <EditableList
          title={formatText("состав", TEXT_CASE.label)}
          valueTitle={formatText("количество", TEXT_CASE.label)}
        >
          {rows.map((row, index) => {
            const component = options.find(({ id }) => id === row.componentId);

            return (
              component && (
                <ComponentRow
                  key={row.componentId}
                  form={form}
                  row={row}
                  component={component}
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

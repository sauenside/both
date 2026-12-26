import { useStore } from "@tanstack/react-form";
import { useAttributeOptions } from "@/entities/attribute";
import type { CategoryRoot } from "@/entities/category";
import { ICON_SIZE } from "@/shared/config/icon";
import { quote } from "@/shared/lib/formatters";
import { displayName, nameWithNote } from "@/shared/lib/localized";
import { CheckList } from "@/shared/ui/form/check-list";
import { Hint } from "@/shared/ui/primitives/hint";
import { Spinner } from "@/shared/ui/primitives/spinner";
import type { CategoryForm } from "../../model/use-category-form";

type AttributesTabProps = {
  form: CategoryForm;
  // Есть у подкатегории: его атрибуты действуют и на неё
  parent: CategoryRoot | undefined;
};

// Какие характеристики заполняют у товаров этой категории
export const AttributesTab = ({ form, parent }: AttributesTabProps) => {
  const attributeIds = useStore(form.store, (state) => state.values.attributeIds);
  const { data: options, isPending } = useAttributeOptions();

  if (isPending) return <Spinner size={ICON_SIZE.large} />;

  if (!options?.length) return <Hint>атрибутов пока нет, создайте их в разделе «Атрибуты»</Hint>;

  return (
    <>
      <Hint>
        {parent
          ? `атрибуты категории ${quote(displayName(parent))} уже действуют, здесь можно добавить свои`
          : "эти характеристики заполняют у товаров категории и всех её подкатегорий"}
      </Hint>
      <CheckList
        items={options.map((option) => ({ id: option.id, label: nameWithNote(option) }))}
        selectedIds={attributeIds}
        lockedIds={parent?.attributeIds}
        onChange={(selectedIds) => form.setFieldValue("attributeIds", selectedIds)}
      />
    </>
  );
};

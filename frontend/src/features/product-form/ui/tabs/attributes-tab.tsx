import { useStore } from "@tanstack/react-form";
import type { AttributeOption } from "@/entities/attribute";
import { Hint } from "@/shared/ui/primitives/hint";
import type { AttributeFormValues } from "../../model/product-form.schema";
import type { ProductForm } from "../../model/use-product-form";
import { AttributeField } from "./attribute-field";
import { VariantList } from "./variant-list";

type AttributesTabProps = {
  form: ProductForm;
  // Атрибуты выбранной категории
  attributes: AttributeOption[];
  onChange: (attribute: AttributeOption, patch: Partial<AttributeFormValues>) => void;
};

// Характеристики товара и разновидности, которые собираются из значений на выбор покупателя
export const AttributesTab = ({ form, attributes, onChange }: AttributesTabProps) => {
  const hasCategory = useStore(form.store, (state) => state.values.categoryId !== "");

  if (attributes.length === 0) {
    return (
      <Hint>
        {hasCategory
          ? "у этой категории нет атрибутов, их выбирают в разделе «Категории»"
          : "сначала выберите категорию на вкладке «Основное»: атрибуты зависят от неё"}
      </Hint>
    );
  }

  return (
    <>
      <Hint>
        если одно из значений выбирает сам покупатель, например размер, отметьте «Покупатель выбирает»: ниже появятся
        разновидности со своей ценой, артикулом и наличием
      </Hint>
      {attributes.map((attribute) => (
        <AttributeField key={attribute.id} form={form} attribute={attribute} onChange={onChange} />
      ))}
      <VariantList form={form} attributes={attributes} />
    </>
  );
};

import type { ReactNode } from "react";
import { VARIANT_STATUS_LABEL } from "@/entities/product";
import { Input } from "@/shared/ui/controls/input";
import { VisibilityPicker } from "@/shared/ui/form/visibility-picker";
import type { VariantFormValues } from "../../model/product-form.schema";
import type { ProductForm } from "../../model/use-product-form";

type VariantRowProps = {
  form: ProductForm;
  variant: VariantFormValues;
  index: number;
  // Чем отличается от соседних, например размер
  title: ReactNode;
  // Цена товара: она действует, пока своей нет
  productPrice: string;
};

// Одна разновидность: наличие, артикул и цена
export const VariantRow = ({ form, variant, index, title, productPrice }: VariantRowProps) => (
  <div className="grouped-list-row">
    <div className="grouped-list-title">{title}</div>
    <VisibilityPicker
      value={variant}
      labels={VARIANT_STATUS_LABEL}
      onChange={(flags) => form.setFieldValue(`variants[${index}]`, (current) => ({ ...current, ...flags }))}
    />
    <form.Field name={`variants[${index}].sku`}>
      {(field) => (
        <Input
          value={field.state.value}
          placeholder="артикул"
          spellCheck={false}
          autoComplete="off"
          invalid={field.state.meta.errors.length > 0}
          onChange={(event) => field.handleChange(event.target.value)}
        />
      )}
    </form.Field>
    <form.Field name={`variants[${index}].price`}>
      {(field) => (
        <Input
          inputMode="numeric"
          value={field.state.value}
          placeholder={productPrice || "цена, ₸"}
          autoComplete="off"
          invalid={field.state.meta.errors.length > 0}
          onChange={(event) => field.handleChange(event.target.value.replace(/\D/g, ""))}
        />
      )}
    </form.Field>
  </div>
);

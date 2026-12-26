import { ProductsField } from "@/entities/product";
import type { PromotionForm } from "../../model/use-promotion-form";

// Товары, на которые действует скидка
export const ProductsTab = ({ form }: { form: PromotionForm }) => (
  <form.Field name="products">
    {(field) => (
      <ProductsField
        hint="скидка уменьшает цену товара, а доплаты за модификаторы остаются прежними"
        listLabel="товаров в акции"
        products={field.state.value}
        invalid={field.state.meta.errors.length > 0}
        onChange={(products) => field.handleChange(products)}
      />
    )}
  </form.Field>
);

import { ProductsField } from "@/entities/product";
import type { ProductForm } from "../../model/use-product-form";

type RecommendationsTabProps = {
  form: ProductForm;
  // Нет, пока товар создаётся
  productId: string | undefined;
};

// Что предложить вместе с товаром, в том порядке, в котором покупатель это увидит
export const RecommendationsTab = ({ form, productId }: RecommendationsTabProps) => (
  <form.Field name="recommendations">
    {(field) => (
      <ProductsField
        hint="покупатель увидит их на странице товара, например десерты к кофе"
        listLabel="рекомендуем"
        products={field.state.value}
        invalid={field.state.meta.errors.length > 0}
        ordered
        getRefusal={({ id }) => (id === productId ? "это он сам" : undefined)}
        onChange={(products) => field.handleChange(products)}
      />
    )}
  </form.Field>
);

import { useStore } from "@tanstack/react-form";
import { PRODUCT_UNIT_LABEL, productUnitSchema } from "@/entities/product";
import { Input } from "@/shared/ui/controls/input";
import { Field } from "@/shared/ui/form/field";
import { FieldRow } from "@/shared/ui/form/field-row";
import { Dropdown, MenuItem } from "@/shared/ui/overlays/dropdown";
import { Hint } from "@/shared/ui/primitives/hint";
import { bundleSavingsLabel } from "../../model/bundle";
import type { ProductForm } from "../../model/use-product-form";

// Сколько стоит и за что эта цена, а у набора — насколько он выгоднее
export const PriceTab = ({ form }: { form: ProductForm }) => {
  const { type, price, bundleGroups } = useStore(form.store, (state) => state.values);
  const savings = bundleSavingsLabel({ price, bundleGroups });

  const priceField = (
    <form.Field name="price">
      {(field) => (
        <Field label="цена, ₸" htmlFor="product-price" hint="если не указать, покупатели увидят «цена по запросу»">
          <Input
            id="product-price"
            inputMode="numeric"
            value={field.state.value}
            placeholder="например, 1200"
            invalid={field.state.meta.errors.length > 0}
            onChange={(event) => field.handleChange(event.target.value.replace(/\D/g, ""))}
          />
        </Field>
      )}
    </form.Field>
  );

  if (type === "BUNDLE") {
    return (
      <>
        {priceField}
        {savings && <Hint>{savings}</Hint>}
      </>
    );
  }

  return (
    <FieldRow>
      {priceField}

      <form.Field name="unit">
        {(field) => (
          <Field label="единица" hint="за что эта цена: за штуку, килограмм или метр">
            <Dropdown label={PRODUCT_UNIT_LABEL[field.state.value]} variant="block">
              {(close) =>
                productUnitSchema.options.map((unit) => (
                  <MenuItem
                    key={unit}
                    checked={unit === field.state.value}
                    onClick={() => {
                      field.handleChange(unit);
                      close();
                    }}
                  >
                    {PRODUCT_UNIT_LABEL[unit]}
                  </MenuItem>
                ))
              }
            </Dropdown>
          </Field>
        )}
      </form.Field>
    </FieldRow>
  );
};

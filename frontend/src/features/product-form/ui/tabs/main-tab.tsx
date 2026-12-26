import { CategoryPicker } from "@/entities/category";
import { LabelPicker } from "@/entities/label";
import { PRODUCT_TYPE_LABEL, productTypeSchema, type ProductType } from "@/entities/product";
import type { Lang } from "@/shared/config/langs";
import { Input } from "@/shared/ui/controls/input";
import { Segmented } from "@/shared/ui/controls/segmented";
import { Field } from "@/shared/ui/form/field";
import { LocalizedFields } from "@/shared/ui/form/localized-fields";
import { PositionField } from "@/shared/ui/form/position-field";
import { SlugField, followName } from "@/shared/ui/form/slug-field";
import { LABELS_MAX } from "../../model/product-form.schema";
import type { ProductForm } from "../../model/use-product-form";

const TYPE_OPTIONS = productTypeSchema.options.map((value) => ({ value, label: PRODUCT_TYPE_LABEL[value] }));

const NAME_PLACEHOLDERS: Record<Lang, string> = {
  Ru: "например, капучино",
  Kk: "мысалы, капучино",
  En: "for example, cappuccino",
};

type MainTabProps = {
  form: ProductForm;
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  requiredLangs: readonly Lang[];
  // Вместе с категорией меняются атрибуты и разновидности
  onCategoryChange: (categoryId: string) => void;
  // Нет у сохранённого товара: вид выбирают один раз
  onTypeChange?: (type: ProductType) => void;
};

// Название и описание на трёх языках, категория, адрес на сайте, артикул, метки и место в списке
export const MainTab = ({
  form,
  lang,
  onLangChange,
  requiredLangs,
  onCategoryChange,
  onTypeChange,
}: MainTabProps) => (
  <>
    {onTypeChange && (
      <form.Field name="type">
        {(field) => (
          <Field label="вид" hint="набор состоит из других товаров и продаётся по одной цене, потом вид не изменить">
            <Segmented options={TYPE_OPTIONS} value={field.state.value} onChange={onTypeChange} />
          </Field>
        )}
      </form.Field>
    )}
    <LocalizedFields
      form={form}
      idPrefix="product"
      lang={lang}
      onLangChange={onLangChange}
      requiredLangs={requiredLangs}
      namePlaceholders={NAME_PLACEHOLDERS}
      descriptionPlaceholder="что это и чем хорошо, простыми словами"
      onNameChange={followName(form)}
    />
    <form.Field name="categoryId">
      {(field) => (
        <Field label="категория">
          <CategoryPicker
            value={field.state.value}
            onChange={onCategoryChange}
            invalid={field.state.meta.errors.length > 0}
          />
        </Field>
      )}
    </form.Field>
    <SlugField
      form={form}
      idPrefix="product"
      placeholder="kapuchino"
      hint="часть ссылки на товар, собирается из русского названия, можно изменить"
    />
    <form.Field name="sku">
      {(field) => (
        <Field label="артикул" htmlFor="product-sku" hint="ваш код товара, необязательный, у других товаров такого быть не должно">
          <Input
            id="product-sku"
            value={field.state.value}
            placeholder="CF-001"
            textCase="none"
            spellCheck={false}
            autoComplete="off"
            invalid={field.state.meta.errors.length > 0}
            onChange={(event) => field.handleChange(event.target.value)}
          />
        </Field>
      )}
    </form.Field>
    <form.Field name="labelIds">
      {(field) => (
        <Field label="метки" hint="плашки на карточке товара, необязательные">
          <LabelPicker
            value={field.state.value}
            onChange={(labelIds) => field.handleChange(labelIds)}
            max={LABELS_MAX}
            invalid={field.state.meta.errors.length > 0}
          />
        </Field>
      )}
    </form.Field>
    <PositionField form={form} idPrefix="product" />
  </>
);

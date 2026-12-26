import { ProductCell, ProductMenu, productRefSchema, type ProductListItem } from "@/entities/product";
import { LANGS, type Lang } from "@/shared/config/langs";
import { Input } from "@/shared/ui/controls/input";
import { EditableLine, EditableLines, EditableListRow } from "@/shared/ui/form/editable-list";
import { Dropdown } from "@/shared/ui/overlays/dropdown";
import { getBundleRefusal, hasChoice } from "../../model/bundle";
import type { BundleGroupFormValues } from "../../model/product-form.schema";
import type { ProductForm } from "../../model/use-product-form";

type BundleGroupRowProps = {
  form: ProductForm;
  group: BundleGroupFormValues;
  index: number;
  isLast: boolean;
  lang: Lang;
  defaultLang: Lang;
};

const toDigits = (text: string) => text.replace(/\D/g, "");

// Одно место в наборе: сам товар, а если их несколько, то название выбора и товары с доплатой
export const BundleGroupRow = ({ form, group, index, isLast, lang, defaultLang }: BundleGroupRowProps) => {
  const { options } = group;
  const isChoice = hasChoice(group);
  const isOnly = (productId: string) => !isChoice && options[0]?.product.id === productId;

  const removeOption = (productId: string) =>
    form.setFieldValue(`bundleGroups[${index}].options`, (current) =>
      current.filter(({ product }) => product.id !== productId),
    );

  const toggleOption = (product: ProductListItem) => {
    if (options.some((option) => option.product.id === product.id)) removeOption(product.id);
    else form.pushFieldValue(`bundleGroups[${index}].options`, { product: productRefSchema.parse(product), price: "" });
  };

  return (
    <EditableListRow
      field={
        isChoice
          ? // Поля всех языков смонтированы, виден выбранный: иначе ошибка поля другого языка терялась бы
            LANGS.map((value) => (
              <form.Field key={value} name={`bundleGroups[${index}].name${value}`}>
                {(field) => (
                  <Input
                    hidden={value !== lang}
                    value={field.state.value}
                    // Перевода нет: покупатель увидит название на языке по умолчанию
                    placeholder={
                      (value !== defaultLang && group[`name${defaultLang}`].trim()) || "например, пончик на выбор"
                    }
                    invalid={field.state.meta.errors.length > 0}
                    onChange={(event) => field.handleChange(event.target.value)}
                  />
                )}
              </form.Field>
            ))
          : options.map(({ product }) => <ProductCell key={product.id} product={product} />)
      }
      valueField={
        <form.Field name={`bundleGroups[${index}].quantity`}>
          {(field) => (
            <Input
              inputMode="numeric"
              value={field.state.value}
              placeholder="1"
              autoComplete="off"
              invalid={field.state.meta.errors.length > 0}
              onChange={(event) => field.handleChange(toDigits(event.target.value))}
            />
          )}
        </form.Field>
      }
      extraField={
        isChoice && (
          <EditableLines>
            {options.map(({ product }, optionIndex) => (
              <EditableLine
                key={product.id}
                field={<ProductCell product={product} />}
                valueField={
                  <form.Field name={`bundleGroups[${index}].options[${optionIndex}].price`}>
                    {(field) => (
                      <Input
                        compact
                        inputMode="numeric"
                        value={field.state.value}
                        placeholder="0 ₸"
                        autoComplete="off"
                        invalid={field.state.meta.errors.length > 0}
                        onChange={(event) => field.handleChange(toDigits(event.target.value))}
                      />
                    )}
                  </form.Field>
                }
                onRemove={() => removeOption(product.id)}
              />
            ))}
          </EditableLines>
        )
      }
      order={{
        isFirst: index === 0,
        isLast,
        onMoveUp: () => form.swapFieldValues("bundleGroups", index, index - 1),
        onMoveDown: () => form.swapFieldValues("bundleGroups", index, index + 1),
      }}
      onRemove={() => form.removeFieldValue("bundleGroups", index)}
    >
      <Dropdown label={isChoice ? "изменить выбор" : "добавить на выбор"} variant="compact">
        {() => (
          <ProductMenu
            selectedIds={options.map(({ product }) => product.id)}
            getRefusal={(product) => (isOnly(product.id) ? "уже здесь" : getBundleRefusal(product))}
            onToggle={toggleOption}
          />
        )}
      </Dropdown>
    </EditableListRow>
  );
};

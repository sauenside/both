import { useStore } from "@tanstack/react-form";
import { ProductMenu, productRefSchema } from "@/entities/product";
import type { Lang } from "@/shared/config/langs";
import { TEXT_CASE } from "@/shared/config/text-case";
import { formatText } from "@/shared/lib/formatters";
import { EditableList } from "@/shared/ui/form/editable-list";
import { Field } from "@/shared/ui/form/field";
import { LangSwitch } from "@/shared/ui/form/lang-switch";
import { Dropdown } from "@/shared/ui/overlays/dropdown";
import { Hint } from "@/shared/ui/primitives/hint";
import { bundleSavingsLabel, createBundleGroup, getBundleRefusal, hasChoice } from "../../model/bundle";
import type { ProductForm } from "../../model/use-product-form";
import { BundleGroupRow } from "./bundle-group-row";

type BundleTabProps = {
  form: ProductForm;
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  // На этом языке название выбора обязательно, на остальных пустое заменится им
  defaultLang: Lang;
};

// Что входит в набор: каждая строка — одно место, на нём один товар или несколько на выбор
export const BundleTab = ({ form, lang, onLangChange, defaultLang }: BundleTabProps) => {
  const { price, bundleGroups } = useStore(form.store, (state) => state.values);
  const savings = bundleSavingsLabel({ price, bundleGroups });

  return (
    <>
      <form.Field name="bundleGroups">
        {(field) => (
          <Field
            label="добавить в набор"
            hint="чтобы покупатель выбирал сам, например пончик из трёх видов, добавьте к товару другие на выбор"
          >
            <Dropdown label="выберите товар" variant="block" invalid={field.state.meta.errors.length > 0}>
              {(close) => (
                <ProductMenu
                  selectedIds={[]}
                  getRefusal={getBundleRefusal}
                  onToggle={(product) => {
                    form.pushFieldValue("bundleGroups", createBundleGroup(productRefSchema.parse(product)));
                    close();
                  }}
                />
              )}
            </Dropdown>
          </Field>
        )}
      </form.Field>

      {bundleGroups.length > 0 && (
        <EditableList
          title={
            <>
              {formatText("что входит", TEXT_CASE.label)}
              {bundleGroups.some(hasChoice) && (
                <LangSwitch
                  lang={lang}
                  onLangChange={onLangChange}
                  align="start"
                  getHint={(value) => (value === defaultLang ? "обязательно" : "можно не заполнять")}
                />
              )}
            </>
          }
          valueTitle={formatText("количество", TEXT_CASE.label)}
        >
          {bundleGroups.map((group, index) => (
            <BundleGroupRow
              key={group.key}
              form={form}
              group={group}
              index={index}
              isLast={index === bundleGroups.length - 1}
              lang={lang}
              defaultLang={defaultLang}
            />
          ))}
        </EditableList>
      )}

      {savings && <Hint>{savings}</Hint>}
    </>
  );
};

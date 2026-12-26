"use client";

import { useCallback, useMemo, useState } from "react";
import { useStore } from "@tanstack/react-form";
import { categoryPathLabel, isCategoryVisible } from "@/entities/category";
import type { MediaGalleryRender } from "@/entities/media";
import {
  PRODUCT_ERROR_MESSAGES,
  PRODUCT_HIDDEN_BY_CATEGORY_NOTE,
  PRODUCT_STATUS_LABEL,
  PRODUCT_TYPE_LABEL,
  ProductThumb,
  priceLabel,
  useCreateProduct,
  useUpdateProduct,
  type Product,
  type ProductType,
} from "@/entities/product";
import { useDefaultLang, useEnabledLangs } from "@/entities/settings";
import { PANEL_LANG, type Lang } from "@/shared/config/langs";
import { TEXT_CASE } from "@/shared/config/text-case";
import { formatText, quote } from "@/shared/lib/formatters";
import { displayName, usageLabel } from "@/shared/lib/localized";
import { isHiddenByParent } from "@/shared/lib/visibility";
import { useLeaveGuard } from "@/shared/ui/form/leave-guard";
import { RecordInfo } from "@/shared/ui/form/record-info";
import { TabbedForm, useTabbedForm } from "@/shared/ui/form/tabbed-form";
import { VisibilitySettings } from "@/shared/ui/form/visibility-settings";
import { useChangeToast } from "@/shared/ui/overlays/toast";
import { toServerFieldErrors } from "../lib/to-server-field-errors";
import { getAvailableAttributes } from "../model/available-attributes";
import { FIELD_LABEL, FIELD_TAB, FORM_TABS, getTabWarnings } from "../model/form-tabs.config";
import {
  isAttributeFilled,
  toFormValues,
  toPrice,
  toProductInput,
  type ProductFormValues,
} from "../model/product-form.schema";
import type { FormOptions } from "../model/use-form-options";
import { useProductAttributes } from "../model/use-product-attributes";
import { useProductForm } from "../model/use-product-form";
import { useProductType } from "../model/use-product-type";
import { AppearanceTab } from "./tabs/appearance-tab";
import { AttributesTab } from "./tabs/attributes-tab";
import { BundleTab } from "./tabs/bundle-tab";
import { ComponentsTab } from "./tabs/components-tab";
import { HoursFields } from "./tabs/hours-fields";
import { MainTab } from "./tabs/main-tab";
import { ModifiersTab } from "./tabs/modifiers-tab";
import { PriceTab } from "./tabs/price-tab";
import { RecommendationsTab } from "./tabs/recommendations-tab";

type ProductFormProps = {
  // Есть — изменение, нет — создание
  product: Product | undefined;
  defaultPosition: number;
  // Пустая — категорию выберут в форме
  defaultCategoryId: string;
  // Записи, из которых собирают товар
  options: FormOptions;
  renderMediaGallery: MediaGalleryRender;
  // После сохранения: получает сохранённый товар
  onSaved: (product: Product) => void;
  // «Отмена»: несохранённые изменения сначала подтверждаются
  onCancel: () => void;
};

// Форма товара на странице: создание и изменение
export const ProductForm = ({
  product,
  defaultPosition,
  defaultCategoryId,
  options,
  renderMediaGallery,
  onSaved,
  onCancel,
}: ProductFormProps) => {
  const { categories, attributes } = options;
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();
  const [lang, setLang] = useState<Lang>(PANEL_LANG);
  const requiredLangs = useEnabledLangs();
  const defaultLang = useDefaultLang();

  const defaults = useMemo(
    () => ({ position: defaultPosition, categoryId: defaultCategoryId }),
    [defaultPosition, defaultCategoryId],
  );
  // Значения, с которыми форма открылась; после сохранения изменений — новые значения записи
  const initialValues = useMemo(
    () => toFormValues(product, defaults, attributes),
    [product, defaults, attributes],
  );
  const getAvailable = useCallback(
    (categoryId: string) => getAvailableAttributes({ attributes, categories }, categoryId, product),
    [attributes, categories, product],
  );
  const form = useProductForm(initialValues, requiredLangs, defaultLang, getAvailable);
  const { changeAttribute, changeCategory } = useProductAttributes({
    form,
    getAvailable,
    savedVariants: initialValues.variants,
  });
  const switchType = useProductType(form, initialValues);
  const changeType = (type: ProductType) => {
    switchType(type);
    // Пока был выбран другой вид, могла смениться категория
    changeCategory(form.state.values.categoryId);
  };
  const values = useStore(form.store, (state) => state.values);
  const name = displayName(values);
  const changed = JSON.stringify(values) !== JSON.stringify(initialValues);
  const confirmLeave = useLeaveGuard(changed);

  const controller = useTabbedForm({
    form,
    // «Информация» есть только у существующего товара
    tabs: FORM_TABS.filter(
      ({ value, type }) => (value !== "info" || product) && (type === undefined || type === values.type),
    ),
    initialTab: "main",
    warnings: getTabWarnings(values, requiredLangs),
    fieldTab: FIELD_TAB,
    fieldLabels: FIELD_LABEL,
    serverErrors: toServerFieldErrors,
    errorMessages: PRODUCT_ERROR_MESSAGES,
    savedMessage: product ? `изменения в ${quote(name)} сохранены` : `${PRODUCT_TYPE_LABEL[values.type]} ${quote(name)} создан`,
    save: (formValues: ProductFormValues) => {
      const input = toProductInput(formValues, getAvailable(formValues.categoryId));
      return product
        ? updateProduct.mutateAsync({ id: product.id, input: { ...input, type: undefined } })
        : createProduct.mutateAsync(input);
    },
    onSaved: (saved) => {
      // Сервер убирает лишние пробелы: форма показывает сохранённое
      form.reset(toFormValues(saved, defaults, attributes));
      onSaved(saved);
    },
  });

  const category = categories.find((option) => option.id === values.categoryId);
  const isHiddenByCategory = !!category && isHiddenByParent(values, { isEnabled: isCategoryVisible(category) });
  const available = getAvailable(values.categoryId);

  // Заполненное не стираем: вернут прежнюю категорию, вернутся и атрибуты
  const lostAttributes = attributes.filter(
    (attribute) =>
      !available.includes(attribute) && values.attributes[attribute.id] && isAttributeFilled(values.attributes[attribute.id]),
  );
  useChangeToast(
    "product-category",
    lostAttributes.length > 0
      ? `в этой категории нет атрибутов: ${lostAttributes.map((attribute) => displayName(attribute)).join(", ")}, они не сохранятся`
      : undefined,
  );

  return (
    <TabbedForm
      controller={controller}
      title={name}
      subtitle={[
        category ? categoryPathLabel(category) : "категория не выбрана",
        priceLabel({ price: toPrice(values.price), unit: values.unit }),
      ].join(", ")}
      media={
        <ProductThumb
          product={{ mediaType: values.mediaType, emoji: values.emoji, picture: values.pictures[0] ?? null }}
          size="md"
        />
      }
      submitLabel={product ? "сохранить" : "создать"}
      onCancel={() => confirmLeave(onCancel)}
      panels={{
        main: (
          <MainTab
            form={form}
            lang={lang}
            onLangChange={setLang}
            requiredLangs={requiredLangs}
            onCategoryChange={changeCategory}
            onTypeChange={product ? undefined : changeType}
          />
        ),
        appearance: <AppearanceTab form={form} renderMediaGallery={renderMediaGallery} />,
        price: <PriceTab form={form} />,
        attributes: <AttributesTab form={form} attributes={available} onChange={changeAttribute} />,
        components: <ComponentsTab form={form} options={options.components} />,
        modifiers: <ModifiersTab form={form} options={options.modifiers} components={options.components} />,
        bundle: <BundleTab form={form} lang={lang} onLangChange={setLang} defaultLang={defaultLang} />,
        recommendations: <RecommendationsTab form={form} productId={product?.id} />,
        visibility: (
          <>
            <VisibilitySettings
              form={form}
              idPrefix="product"
              labels={PRODUCT_STATUS_LABEL}
              note={isHiddenByCategory ? PRODUCT_HIDDEN_BY_CATEGORY_NOTE : undefined}
              activeLabel="есть в наличии"
              activeHint="если выключить, покупатели увидят товар с пометкой «нет в наличии»"
            />
            <HoursFields form={form} />
          </>
        ),
        info: product && (
          <RecordInfo
            record={product}
            rows={[
              { label: "вид", value: formatText(PRODUCT_TYPE_LABEL[product.type], TEXT_CASE.label) },
              { label: "категория", value: categoryPathLabel(product.category) },
              { label: "цена", value: formatText(priceLabel(product), TEXT_CASE.label) },
              product.type === "BUNDLE"
                ? { label: "мест в наборе", value: product.bundleGroups.length }
                : { label: "разновидностей", value: product.variants.length },
              ...(product.type === "SIMPLE" ? [{ label: "наборы", value: usageLabel(product.bundles) }] : []),
              { label: "акции", value: usageLabel(product.promotions) },
            ]}
          />
        ),
      }}
    />
  );
};

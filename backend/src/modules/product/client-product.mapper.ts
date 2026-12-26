import type { ToPictureView } from "@/modules/picture";
import { findBestSale } from "@/modules/promotion";
import { MediaType } from "@/shared/database";
import { pickLocalized, pickLocalizedOrAny, type Locale } from "@/shared/i18n";
import { isOpenAt, toAvailability, type ProductHours } from "./product.hours";
import { toOffer, toPromotions, type Offerable } from "./product.offer";
import { groupAttributes } from "./product.relations";
import type { VisibleProductDetail, VisibleProductRow } from "./product.repository";

// Что нужно знать, чтобы ответить сайту: язык, который час в магазине и адреса картинок
type Storefront = { locale: Locale; minute: number; toPicture: ToPictureView };

type Named = { id: string; nameKk: string; nameRu: string; nameEn: string };

// То, что у строки списка и у страницы товара одинаково
type ProductBase = Omit<VisibleProductRow, "pictures" | "variants"> & Offerable;

type BundleGroup = VisibleProductDetail["bundleGroups"][number];

type BundledProduct = BundleGroup["options"][number]["product"];

type Composition = Pick<VisibleProductDetail, "components" | "modifiers">;

type ComponentRef = Composition["components"][number]["component"];

type Orderable = ProductHours & {
  isActive: boolean;
  category: { isActive: boolean; parent: { isActive: boolean } | null };
};

type VariantRow = VisibleProductDetail["variants"][number];

// Название на выключенном раньше языке могло остаться пустым
const toNamed = (record: Named, { locale }: Pick<Storefront, "locale">) => ({
  id: record.id,
  name: pickLocalizedOrAny(record, "name", locale),
});

const toValue = (value: Named & { color: string | null }, storefront: Storefront) => ({
  ...toNamed(value, storefront),
  color: value.color,
});

const toComponent = (component: ComponentRef, storefront: Storefront) => ({
  ...toNamed(component, storefront),
  description: pickLocalized(component, "description", storefront.locale),
  mediaType: component.mediaType,
  emoji: component.emoji,
  picture: storefront.toPicture(component.picture),
  isAllergen: component.isAllergen,
});

// Товар есть, его категория открыта, и сейчас его часы
const isOrderable = ({ isActive, category, ...hours }: Orderable, minute: number) =>
  isActive && category.isActive && (category.parent?.isActive ?? true) && isOpenAt(hours, minute);

// Можно ли заказать. Если заведены разновидности, нужна хотя бы одна, у набора — хотя бы один товар на каждом месте
const isAvailable = (product: ProductBase, minute: number) =>
  isOrderable(product, minute) &&
  (product._count.variants === 0 || product.variants.some((variant) => variant.isActive)) &&
  product.bundleGroups.every(({ options }) => options.some((option) => isOrderable(option.product, minute)));

const sum = (numbers: number[]) => numbers.reduce((total, number) => total + number, 0);

// На сколько набор дешевле, чем те же товары по отдельности, без учёта акций. isFrom значит «от»: зависит от выбора.
// Если у товара нет цены, сравнить не с чем
const toSavings = ({ price, bundleGroups }: Pick<ProductBase, "price" | "bundleGroups">) => {
  if (price === null || bundleGroups.length === 0) return null;

  const groups = bundleGroups.map(({ quantity, options }) =>
    options.flatMap(({ product, price: surcharge }) =>
      product.price === null ? [] : product.price * quantity - surcharge,
    ),
  );
  if (groups.some((values, index) => values.length < bundleGroups[index].options.length)) return null;

  const amount = sum(groups.map((values) => Math.min(...values))) - price;
  const maxAmount = sum(groups.map((values) => Math.max(...values))) - price;
  return amount > 0 ? { amount, isFrom: maxAmount > amount } : null;
};

const toProductBase = (product: ProductBase, storefront: Storefront) => ({
  ...toNamed(product, storefront),
  type: product.type,
  slug: product.slug,
  category: { ...toNamed(product.category, storefront), slug: product.category.slug },
  mediaType: product.mediaType,
  emoji: product.emoji,
  ...toOffer(product),
  unit: product.unit,
  savings: toSavings(product),
  isActive: isAvailable(product, storefront.minute),
  availability: toAvailability(product, storefront.minute),
  labels: product.labels.map(({ label }) => ({ ...toNamed(label, storefront), emoji: label.emoji, color: label.color })),
  // Идущие акции товара; какая из них дала скидку, указано в sale
  promotions: toPromotions(product).map((promotion) => ({
    ...toNamed(promotion, storefront),
    slug: promotion.slug,
    discountType: promotion.discountType,
    discountValue: promotion.discountValue,
  })),
});

const uniqueById = <T extends { id: string }>(records: T[]) => [
  ...new Map(records.map((record) => [record.id, record])).values(),
];

// Из чего покупатель выбирает разновидность: цвет: чёрный, белый, размер: S, M, L
const toVariantAttributes = (variants: VariantRow[], storefront: Storefront) => {
  const values = uniqueById(variants.flatMap((variant) => variant.values.map(({ value }) => value)));
  return uniqueById(values.map(({ attribute }) => attribute)).map((attribute) => ({
    ...toNamed(attribute, storefront),
    type: attribute.type,
    values: values.filter(({ attributeId }) => attributeId === attribute.id).map((value) => toValue(value, storefront)),
  }));
};

// Выбран эмодзи или «нет» — фото не показываем, хотя в галерее они могли остаться
const hasPictures = ({ mediaType }: { mediaType: MediaType }) => mediaType === MediaType.PICTURE;

const toMainPicture = (
  product: Pick<VisibleProductRow, "mediaType" | "pictures">,
  { toPicture }: Pick<Storefront, "toPicture">,
) => toPicture((hasPictures(product) && product.pictures[0]?.picture) || null);

// Из чего состоит товар и что к нему выбирают
const toComposition = ({ components, modifiers }: Composition, storefront: Storefront) => {
  const componentIds = new Set(components.map(({ component }) => component.id));

  return {
    components: components.map(({ component, amount, unit, isRemovable }) => ({
      ...toComponent(component, storefront),
      amount,
      unit,
      isRemovable,
    })),
    // Модификатор, у которого скрыты все варианты, выбрать нельзя
    modifiers: modifiers
      .filter(({ modifier }) => modifier.options.length > 0)
      .map(({ modifier, replacedComponentId }) => ({
        ...toNamed(modifier, storefront),
        description: pickLocalized(modifier, "description", storefront.locale),
        isRequired: modifier.isRequired,
        maxSelect: modifier.maxSelect,
        isActive: modifier.isActive,
        // Скрытого компонента в составе нет, заменять нечего
        replacedComponentId: replacedComponentId && componentIds.has(replacedComponentId) ? replacedComponentId : null,
        options: modifier.options.map((option) => ({
          ...toNamed(option, storefront),
          price: option.price,
          isDefault: option.isDefault,
          isActive: option.isActive,
          component: option.component?.isEnabled ? toComponent(option.component, storefront) : null,
        })),
      })),
  };
};

const toBundledProduct = (product: BundledProduct, storefront: Storefront) => {
  const { isEnabled, category } = product;
  const isVisible = isEnabled && category.isEnabled && (category.parent?.isEnabled ?? true);

  return {
    ...toNamed(product, storefront),
    // У скрытого товара нет своей страницы
    slug: isVisible ? product.slug : null,
    mediaType: product.mediaType,
    emoji: product.emoji,
    picture: toMainPicture(product, storefront),
    price: product.price,
    unit: product.unit,
    isActive: isOrderable(product, storefront.minute),
    ...toComposition(product, storefront),
  };
};

// Одно место в наборе: товар один или покупатель выбирает из нескольких
const toBundleGroup = ({ id, quantity, options, ...names }: BundleGroup, storefront: Storefront) => ({
  id,
  name: pickLocalizedOrAny(names, "name", storefront.locale) || null,
  quantity,
  options: options.map(({ product, price }) => ({ price, product: toBundledProduct(product, storefront) })),
});

export const toClientProductListItem = (product: VisibleProductRow, storefront: Storefront) => ({
  ...toProductBase(product, storefront),
  picture: toMainPicture(product, storefront),
});

export const toClientProduct = (product: VisibleProductDetail, storefront: Storefront) => ({
  ...toProductBase(product, storefront),
  sku: product.sku,
  description: pickLocalized(product, "description", storefront.locale),
  pictures: hasPictures(product) ? product.pictures.map(({ picture }) => storefront.toPicture(picture)) : [],
  attributes: groupAttributes(product.attributes).map(({ attribute, values, number, boolean }) => ({
    ...toNamed(attribute, storefront),
    type: attribute.type,
    unit: pickLocalizedOrAny(attribute, "unit", storefront.locale) || null,
    values: values.map((value) => toValue(value, storefront)),
    number,
    boolean,
  })),
  variantAttributes: toVariantAttributes(product.variants, storefront),
  variants: product.variants.map((variant) => {
    const price = variant.price ?? product.price;
    return {
      id: variant.id,
      sku: variant.sku,
      valueIds: variant.values.map(({ value }) => value.id),
      pictureId: (hasPictures(product) && variant.productPicture?.pictureId) || null,
      isActive: variant.isActive,
      price,
      sale: findBestSale(price, toPromotions(product)),
    };
  }),
  ...toComposition(product, storefront),
  bundleGroups: product.bundleGroups.map((group) => toBundleGroup(group, storefront)),
  recommendations: product.recommendations.map(({ recommended }) => toClientProductListItem(recommended, storefront)),
});

import type { ProductListItem, ProductRef } from "@/entities/product";
import { formatMoney } from "@/shared/lib/formatters";
import { localizedFields } from "@/shared/lib/localized";
import { toPrice, type BundleGroupFormValues, type ProductFormValues } from "./product-form.schema";

let createdGroups = 0;

export const createBundleGroup = (product: ProductRef): BundleGroupFormValues => {
  createdGroups += 1;
  return {
    id: null,
    key: `new-${createdGroups}`,
    ...localizedFields("name", () => ""),
    quantity: "1",
    options: [{ product, price: "" }],
  };
};

// Почему товар нельзя положить в набор
export const getBundleRefusal = ({ type, variantsCount }: ProductListItem) => {
  if (type === "BUNDLE") return "это набор";
  return variantsCount > 0 ? "есть разновидности" : undefined;
};

// Из нескольких товаров покупатель выбирает один
export const hasChoice = ({ options }: Pick<BundleGroupFormValues, "options">) => options.length > 1;

type Range = { min: number; max: number };

const toRange = (numbers: number[]): Range => ({ min: Math.min(...numbers), max: Math.max(...numbers) });

const addRanges = (ranges: Range[]) =>
  ranges.reduce((total, { min, max }) => ({ min: total.min + min, max: total.max + max }), { min: 0, max: 0 });

const rangeLabel = ({ min, max }: Range) => (min === max ? formatMoney(min) : `от ${formatMoney(min)}`);

// Что покупатель сэкономит: «по отдельности от 3 000 ₸, выгода от 300 ₸»
export const bundleSavingsLabel = ({ price, bundleGroups }: Pick<ProductFormValues, "price" | "bundleGroups">) => {
  if (bundleGroups.length === 0) return undefined;
  if (bundleGroups.some(({ options }) => options.some(({ product }) => product.price === null))) {
    return "у части товаров нет цены, поэтому выгоду не посчитать";
  }

  const rows = bundleGroups.map((group) =>
    group.options.map(({ product, price: surcharge }) => ({
      separate: (product.price ?? 0) * Number(group.quantity),
      surcharge: hasChoice(group) ? Number(surcharge) : 0,
    })),
  );
  const separate = `по отдельности ${rangeLabel(addRanges(rows.map((row) => toRange(row.map((item) => item.separate)))))}`;

  const bundlePrice = toPrice(price);
  if (bundlePrice === null) return separate;

  const total = addRanges(rows.map((row) => toRange(row.map((item) => item.separate - item.surcharge))));
  const savings = { min: total.min - bundlePrice, max: total.max - bundlePrice };
  return `${separate}, ${savings.min > 0 ? `выгода ${rangeLabel(savings)}` : "набор не выгоднее"}`;
};

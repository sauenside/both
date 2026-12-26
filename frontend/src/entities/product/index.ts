// Модель
export {
  componentUnitSchema,
  productRefSchema,
  productTypeSchema,
  productUnitSchema,
  type Product,
  type ProductInput,
  type ProductListItem,
  type ProductRef,
  type ProductType,
} from "./model/schemas";
export {
  PRODUCT_ERROR_MESSAGES,
  PRODUCT_HIDDEN_BY_CATEGORY_NOTE,
  PRODUCT_NOT_FOUND_MESSAGE,
  PRODUCT_NOUNS,
  PRODUCT_SKU_TAKEN_MESSAGE,
  PRODUCT_SLUG_TAKEN_MESSAGE,
  PRODUCT_STATUS_LABEL,
  PRODUCT_TYPE_LABEL,
  PRODUCT_UNIT_LABEL,
  PRODUCT_VARIANTS_IN_BUNDLE_MESSAGE,
  SHORT_UNIT_LABEL,
  VARIANT_NOUNS,
  VARIANT_STATUS_LABEL,
} from "./model/product.config";
export { hoursLabel } from "./model/hours-label";
export { NO_PRICE_LABEL, priceLabel } from "./model/price-label";

// API
export * from "./api";

// UI
export { ProductCell } from "./ui/product-cell";
export { ProductMenu } from "./ui/product-menu";
export { ProductPrice } from "./ui/product-price";
export { ProductThumb } from "./ui/product-thumb";
export { ProductsField } from "./ui/products-field";

import { PRODUCT_TYPE_LABEL, ProductThumb, VARIANT_NOUNS, type ProductListItem } from "@/entities/product";
import { plural } from "@/shared/lib/formatters";
import { displayName } from "@/shared/lib/localized";
import { TextCell } from "@/shared/ui/primitives/text-cell";

const detailsOf = ({ type, sku, variantsCount }: ProductListItem) =>
  [type === "BUNDLE" && PRODUCT_TYPE_LABEL[type], sku && `артикул ${sku}`, variantsCount > 0 && `${variantsCount} ${plural(variantsCount, VARIANT_NOUNS)}`]
    .filter(Boolean)
    .join(", ");

export const NameCell = ({ product }: { product: ProductListItem }) => (
  <TextCell strong hint={detailsOf(product)} media={<ProductThumb product={product} />}>
    {displayName(product)}
  </TextCell>
);

import { displayName } from "@/shared/lib/localized";
import { getVisibility } from "@/shared/lib/visibility";
import { TextCell } from "@/shared/ui/primitives/text-cell";
import type { ThumbSize } from "@/shared/ui/primitives/thumb";
import { priceLabel } from "../model/price-label";
import { PRODUCT_STATUS_LABEL } from "../model/product.config";
import type { ProductRef } from "../model/schemas";
import { ProductThumb } from "./product-thumb";

// Цена, а если товар сейчас не купить, то и почему: «1 200 ₸, нет в наличии»
const detailsOf = (product: ProductRef) => {
  const status = getVisibility(product);
  return [priceLabel(product), status !== "available" && PRODUCT_STATUS_LABEL[status]].filter(Boolean).join(", ");
};

type ProductCellProps = {
  product: ProductRef;
  size?: ThumbSize;
};

// Товар строкой в списке другой записи или карточкой в меню
export const ProductCell = ({ product, size }: ProductCellProps) => (
  <TextCell strong hint={detailsOf(product)} media={<ProductThumb product={product} size={size} />}>
    {displayName(product)}
  </TextCell>
);

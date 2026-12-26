import Link from "next/link";
import clsx from "clsx";
import { LabelBadge } from "@/entities/label";
import {
  hoursLabel,
  PRODUCT_STATUS_LABEL,
  PRODUCT_TYPE_LABEL,
  ProductPrice,
  ProductThumb,
  VARIANT_NOUNS,
  type ProductListItem,
} from "@/entities/product";
import { ROUTES } from "@/shared/config/routes";
import { plural } from "@/shared/lib/formatters";
import { displayName } from "@/shared/lib/localized";
import { getVisibility } from "@/shared/lib/visibility";
import { Hint } from "@/shared/ui/primitives/hint";
import type { ThumbSize } from "@/shared/ui/primitives/thumb";
import "./product-card.css";

type ProductCardProps = {
  product: ProductListItem;
  thumbSize: ThumbSize;
};

// Чем товар отличается от обычного: «нет в наличии, набор, 3 разновидности, с 08:00 до 12:00»
const detailsOf = (product: ProductListItem) => {
  const status = getVisibility(product);

  return [
    status !== "available" && PRODUCT_STATUS_LABEL[status],
    product.type === "BUNDLE" && PRODUCT_TYPE_LABEL.BUNDLE,
    product.variantsCount > 0 && `${product.variantsCount} ${plural(product.variantsCount, VARIANT_NOUNS)}`,
    hoursLabel(product),
  ]
    .filter(Boolean)
    .join(", ");
};

export const ProductCard = ({ product, thumbSize }: ProductCardProps) => {
  const details = detailsOf(product);

  return (
    <Link
      href={ROUTES.product(product.id, "menu")}
      className={clsx("board-card", getVisibility(product) !== "available" && "is-pale")}
    >
      <ProductThumb product={product} size={thumbSize} />
      <div className="board-card-content">
        <div className="board-card-name">{displayName(product)}</div>
        <ProductPrice product={product} />
        {details && <Hint>{details}</Hint>}
        {product.labels.length > 0 && (
          <div className="board-card-labels">
            {product.labels.map((label) => (
              <LabelBadge key={label.id} label={label} />
            ))}
          </div>
        )}
      </div>
    </Link>
  );
};

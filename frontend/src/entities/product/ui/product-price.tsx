import { TEXT_CASE } from "@/shared/config/text-case";
import { formatMoney, formatText } from "@/shared/lib/formatters";
import { priceLabel } from "../model/price-label";
import type { ProductListItem } from "../model/schemas";
import "./product-price.css";

type ProductPriceProps = {
  product: Pick<ProductListItem, "offer" | "unit">;
};

// Цена, как на сайте: «1 080 ₸» и зачёркнутая прежняя, если идёт акция, «от 9 000 ₸», «цена по запросу»
export const ProductPrice = ({ product: { offer, unit } }: ProductPriceProps) => {
  const { price, sale, isPriceFrom } = offer;
  const label = priceLabel({ price: sale?.price ?? price, unit });

  return (
    <div className="price">
      <div>{formatText(isPriceFrom && price !== null ? `от ${label}` : label, TEXT_CASE.label)}</div>
      {sale && price !== null && <div className="old-price">{formatMoney(price)}</div>}
    </div>
  );
};

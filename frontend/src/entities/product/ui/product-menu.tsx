import { useState } from "react";
import { useDelayedValue } from "@/shared/lib/hooks";
import { displayName } from "@/shared/lib/localized";
import { MenuItem, MenuScroll, MenuSearch } from "@/shared/ui/overlays/dropdown";
import { Hint } from "@/shared/ui/primitives/hint";
import { useProductList } from "../api/product.queries";
import { priceLabel } from "../model/price-label";
import type { ProductListItem } from "../model/schemas";
import { ProductThumb } from "./product-thumb";

// Почему товар нельзя выбрать, например «это набор»
export type GetRefusal = (product: ProductListItem) => string | undefined;

type ProductMenuProps = {
  // Выбранные отмечены галочкой
  selectedIds: string[];
  // Нажатие добавляет товар, а у выбранного убирает
  onToggle: (product: ProductListItem) => void;
  getRefusal?: GetRefusal;
};

// Содержимое меню выбора товаров. Их могут быть тысячи, поэтому ищет сервер, а в меню только начало списка
export const ProductMenu = ({ selectedIds, onToggle, getRefusal }: ProductMenuProps) => {
  const [search, setSearch] = useState("");
  const [draft, changeDraft] = useDelayedValue(search, setSearch);
  const { data, isPending, hasNextPage } = useProductList({
    filters: { search, status: "all", categoryId: "all" },
    sort: { key: "position", order: "asc" },
  });
  const products = data?.pages.flatMap((page) => page.items) ?? [];

  const status = () => {
    if (isPending) return "загружаем товары…";
    if (products.length === 0) return search ? "ничего не найдено" : "товаров пока нет, сначала создайте хотя бы один";
    return hasNextPage ? "показаны не все, найдите нужный по названию или артикулу" : undefined;
  };
  const statusText = status();

  return (
    <>
      <MenuSearch value={draft} placeholder="найти товар" onChange={changeDraft} />
      <MenuScroll>
        {products.map((product) => {
          const refusal = getRefusal?.(product);

          return (
            <MenuItem
              key={product.id}
              checked={selectedIds.includes(product.id)}
              hint={refusal ?? priceLabel(product)}
              disabled={!!refusal}
              onClick={() => onToggle(product)}
            >
              <ProductThumb product={product} />
              {displayName(product)}
            </MenuItem>
          );
        })}
      </MenuScroll>
      {statusText && <Hint>{statusText}</Hint>}
    </>
  );
};

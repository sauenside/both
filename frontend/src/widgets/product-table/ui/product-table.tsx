"use client";

import { useMemo } from "react";
import { Package } from "lucide-react";
import { useProductList, useProductMetrics, type ProductListItem } from "@/entities/product";
import { toSelectedProduct, useProductSelection } from "@/features/product-bulk-actions";
import { useProductFiltersStore } from "@/features/product-filter";
import { CreateProductButton } from "@/features/product-form";
import { useProductSortStore } from "@/features/product-sort";
import { ICON_SIZE } from "@/shared/config/icon";
import { createResourceTable } from "@/shared/ui/resource-kit";
import {
  PRODUCT_COLUMNS,
  PRODUCT_COLUMNS_TEMPLATE,
  PRODUCT_COLUMN_LAYOUT,
  PRODUCT_MOBILE_COLUMNS_TEMPLATE,
  PRODUCT_MOBILE_MIN_WIDTH,
  PRODUCT_TABLE_MIN_WIDTH,
} from "../model/product.columns";

const ProductDataTable = createResourceTable({
  columns: PRODUCT_COLUMNS,
  columnsTemplate: PRODUCT_COLUMNS_TEMPLATE,
  minWidth: PRODUCT_TABLE_MIN_WIDTH,
  mobileColumnsTemplate: PRODUCT_MOBILE_COLUMNS_TEMPLATE,
  mobileMinWidth: PRODUCT_MOBILE_MIN_WIDTH,
  layout: PRODUCT_COLUMN_LAYOUT,
  getRowId: (product: ProductListItem) => product.id,
  emptyState: {
    icon: <Package size={ICON_SIZE.extraLarge} />,
    title: "товаров пока нет",
    text: "создайте первый: название, категория, фото и цена",
  },
  selection: {
    useStore: useProductSelection,
    toItem: toSelectedProduct,
  },
});

export const ProductTable = () => {
  const filters = useProductFiltersStore.useValue();
  const sort = useProductSortStore.useValue();
  const resetAll = useProductFiltersStore((state) => state.resetAll);
  const list = useProductList({ filters, sort });
  const { data: metrics } = useProductMetrics();

  const rows = useMemo(() => list.data?.pages.flatMap((page) => page.items) ?? [], [list.data]);

  return (
    <ProductDataTable
      rows={rows}
      pending={list.isPending || !metrics}
      updating={list.isPlaceholderData}
      emptyKind={metrics?.total === 0 ? "none" : rows.length === 0 ? "not-found" : undefined}
      createAction={<CreateProductButton label="создать товар" />}
      onReset={resetAll}
      striped
      hasMore={!!list.hasNextPage}
      loadingMore={list.isFetchingNextPage}
      onLoadMore={() => list.fetchNextPage()}
    />
  );
};

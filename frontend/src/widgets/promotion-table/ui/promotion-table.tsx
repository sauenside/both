"use client";

import { useMemo } from "react";
import { Percent } from "lucide-react";
import { usePromotionList, usePromotionMetrics, type PromotionListItem } from "@/entities/promotion";
import { toSelectedPromotion, usePromotionSelection } from "@/features/promotion-bulk-actions";
import { usePromotionFiltersStore } from "@/features/promotion-filter";
import { CreatePromotionButton } from "@/features/promotion-form";
import { usePromotionSortStore } from "@/features/promotion-sort";
import { ICON_SIZE } from "@/shared/config/icon";
import { createResourceTable } from "@/shared/ui/resource-kit";
import {
  PROMOTION_COLUMNS,
  PROMOTION_COLUMNS_TEMPLATE,
  PROMOTION_COLUMN_LAYOUT,
  PROMOTION_MOBILE_COLUMNS_TEMPLATE,
  PROMOTION_MOBILE_MIN_WIDTH,
  PROMOTION_TABLE_MIN_WIDTH,
} from "../model/promotion.columns";

const PromotionDataTable = createResourceTable({
  columns: PROMOTION_COLUMNS,
  columnsTemplate: PROMOTION_COLUMNS_TEMPLATE,
  minWidth: PROMOTION_TABLE_MIN_WIDTH,
  mobileColumnsTemplate: PROMOTION_MOBILE_COLUMNS_TEMPLATE,
  mobileMinWidth: PROMOTION_MOBILE_MIN_WIDTH,
  layout: PROMOTION_COLUMN_LAYOUT,
  getRowId: (promotion: PromotionListItem) => promotion.id,
  emptyState: {
    icon: <Percent size={ICON_SIZE.extraLarge} />,
    title: "акций пока нет",
    text: "создайте первую, например «кофе дня» со скидкой 10%",
  },
  selection: {
    useStore: usePromotionSelection,
    toItem: toSelectedPromotion,
  },
});

export const PromotionTable = () => {
  const filters = usePromotionFiltersStore.useValue();
  const sort = usePromotionSortStore.useValue();
  const resetAll = usePromotionFiltersStore((state) => state.resetAll);
  const list = usePromotionList({ filters, sort });
  const { data: metrics } = usePromotionMetrics();

  const rows = useMemo(() => list.data?.pages.flatMap((page) => page.items) ?? [], [list.data]);

  return (
    <PromotionDataTable
      rows={rows}
      pending={list.isPending || !metrics}
      updating={list.isPlaceholderData}
      emptyKind={metrics?.total === 0 ? "none" : rows.length === 0 ? "not-found" : undefined}
      createAction={<CreatePromotionButton label="создать акцию" />}
      onReset={resetAll}
      striped
      hasMore={!!list.hasNextPage}
      loadingMore={list.isFetchingNextPage}
      onLoadMore={() => list.fetchNextPage()}
    />
  );
};

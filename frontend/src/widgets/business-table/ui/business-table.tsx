"use client";

import { useMemo } from "react";
import { Store } from "lucide-react";
import { useBusinessList, type Business } from "@/entities/business";
import { toSelectedBusiness, useBusinessSelection } from "@/features/business-bulk-actions";
import { CreateBusinessButton } from "@/features/business-form";
import { ICON_SIZE } from "@/shared/config/icon";
import { createResourceTable } from "@/shared/ui/resource-kit";
import {
  BUSINESS_COLUMNS,
  BUSINESS_COLUMNS_TEMPLATE,
  BUSINESS_COLUMN_LAYOUT,
  BUSINESS_MOBILE_COLUMNS_TEMPLATE,
  BUSINESS_MOBILE_MIN_WIDTH,
  BUSINESS_TABLE_MIN_WIDTH,
} from "../model/business.columns";

const BusinessDataTable = createResourceTable({
  columns: BUSINESS_COLUMNS,
  columnsTemplate: BUSINESS_COLUMNS_TEMPLATE,
  minWidth: BUSINESS_TABLE_MIN_WIDTH,
  mobileColumnsTemplate: BUSINESS_MOBILE_COLUMNS_TEMPLATE,
  mobileMinWidth: BUSINESS_MOBILE_MIN_WIDTH,
  layout: BUSINESS_COLUMN_LAYOUT,
  getRowId: (business: Business) => business.id,
  emptyState: {
    icon: <Store size={ICON_SIZE.extraLarge} />,
    title: "филиалов пока нет",
    text: "создайте первый, он станет филиалом по умолчанию",
  },
  selection: {
    useStore: useBusinessSelection,
    toItem: toSelectedBusiness,
  },
});

export const BusinessTable = () => {
  const list = useBusinessList();
  const rows = useMemo(() => list.data?.pages.flatMap((page) => page.items) ?? [], [list.data]);

  return (
    <BusinessDataTable
      rows={rows}
      pending={list.isPending}
      updating={false}
      emptyKind={rows.length === 0 ? "none" : undefined}
      createAction={<CreateBusinessButton label="создать филиал" />}
      striped
      hasMore={!!list.hasNextPage}
      loadingMore={list.isFetchingNextPage}
      onLoadMore={() => list.fetchNextPage()}
    />
  );
};

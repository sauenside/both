"use client";

import { useMemo } from "react";
import { Puzzle } from "lucide-react";
import { useComponentList, useComponentMetrics, type Component } from "@/entities/component";
import { toSelectedComponent, useComponentSelection } from "@/features/component-bulk-actions";
import { useComponentFiltersStore } from "@/features/component-filter";
import { CreateComponentButton } from "@/features/component-form";
import { useComponentSortStore } from "@/features/component-sort";
import { ICON_SIZE } from "@/shared/config/icon";
import { createResourceTable } from "@/shared/ui/resource-kit";
import {
  COMPONENT_COLUMNS,
  COMPONENT_COLUMNS_TEMPLATE,
  COMPONENT_COLUMN_LAYOUT,
  COMPONENT_MOBILE_COLUMNS_TEMPLATE,
  COMPONENT_MOBILE_MIN_WIDTH,
  COMPONENT_TABLE_MIN_WIDTH,
} from "../model/component.columns";

const ComponentDataTable = createResourceTable({
  columns: COMPONENT_COLUMNS,
  columnsTemplate: COMPONENT_COLUMNS_TEMPLATE,
  minWidth: COMPONENT_TABLE_MIN_WIDTH,
  mobileColumnsTemplate: COMPONENT_MOBILE_COLUMNS_TEMPLATE,
  mobileMinWidth: COMPONENT_MOBILE_MIN_WIDTH,
  layout: COMPONENT_COLUMN_LAYOUT,
  getRowId: (component: Component) => component.id,
  emptyState: {
    icon: <Puzzle size={ICON_SIZE.extraLarge} />,
    title: "компонентов пока нет",
    text: "создайте первый, например «молоко» или «хлопок»",
  },
  selection: {
    useStore: useComponentSelection,
    toItem: toSelectedComponent,
  },
});

export const ComponentTable = () => {
  const filters = useComponentFiltersStore.useValue();
  const sort = useComponentSortStore.useValue();
  const resetAll = useComponentFiltersStore((state) => state.resetAll);
  const list = useComponentList({ filters, sort });
  const { data: metrics } = useComponentMetrics();

  const rows = useMemo(() => list.data?.pages.flatMap((page) => page.items) ?? [], [list.data]);

  return (
    <ComponentDataTable
      rows={rows}
      pending={list.isPending || !metrics}
      updating={list.isPlaceholderData}
      emptyKind={metrics?.total === 0 ? "none" : rows.length === 0 ? "not-found" : undefined}
      createAction={<CreateComponentButton label="создать компонент" />}
      onReset={resetAll}
      striped
      hasMore={!!list.hasNextPage}
      loadingMore={list.isFetchingNextPage}
      onLoadMore={() => list.fetchNextPage()}
    />
  );
};

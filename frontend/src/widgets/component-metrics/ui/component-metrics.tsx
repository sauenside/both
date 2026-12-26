"use client";

import { Puzzle, TriangleAlert } from "lucide-react";
import { useComponentMetrics } from "@/entities/component";
import { ICON_SIZE } from "@/shared/config/icon";
import { SlotGroup, useMetricSlots } from "@/shared/ui/primitives/slot-number";
import { DisplayMetrics, Metric, ResourcePageMetrics } from "@/shared/ui/templates/resource-page";

export const ComponentMetrics = () => {
  const { loading, slot } = useMetricSlots(useComponentMetrics());

  return (
    <ResourcePageMetrics>
      <SlotGroup scope="components" loading={loading}>
        <Metric
          icon={<Puzzle size={ICON_SIZE.medium} />}
          label="компонентов"
          value={slot("total", (metrics) => metrics.total)}
        />
        <DisplayMetrics renderValue={(status) => slot(`status.${status}`, (metrics) => metrics.status[status])} />
        <Metric
          icon={<TriangleAlert size={ICON_SIZE.medium} />}
          label="аллергенов"
          value={slot("allergens", (metrics) => metrics.allergens)}
        />
      </SlotGroup>
    </ResourcePageMetrics>
  );
};

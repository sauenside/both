"use client";

import { BadgeCheck } from "lucide-react";
import { useLabelMetrics } from "@/entities/label";
import { ICON_SIZE } from "@/shared/config/icon";
import { SlotGroup, useMetricSlots } from "@/shared/ui/primitives/slot-number";
import { DisplayMetrics, Metric, ResourcePageMetrics } from "@/shared/ui/templates/resource-page";

export const LabelMetrics = () => {
  const { loading, slot } = useMetricSlots(useLabelMetrics());

  return (
    <ResourcePageMetrics>
      <SlotGroup scope="labels" loading={loading}>
        <Metric
          icon={<BadgeCheck size={ICON_SIZE.medium} />}
          label="меток"
          value={slot("total", (metrics) => metrics.total)}
        />
        <DisplayMetrics renderValue={(status) => slot(`status.${status}`, (metrics) => metrics.status[status])} />
      </SlotGroup>
    </ResourcePageMetrics>
  );
};

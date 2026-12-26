"use client";

import { Package, Tag } from "lucide-react";
import { NO_PRICE_LABEL, PRODUCT_STATUS_LABEL, useProductMetrics } from "@/entities/product";
import { ICON_SIZE } from "@/shared/config/icon";
import { SlotGroup, useMetricSlots } from "@/shared/ui/primitives/slot-number";
import { Metric, ResourcePageMetrics, VisibilityMetrics } from "@/shared/ui/templates/resource-page";

export const ProductMetrics = () => {
  const { loading, slot } = useMetricSlots(useProductMetrics());

  return (
    <ResourcePageMetrics>
      <SlotGroup scope="products" loading={loading}>
        <Metric
          icon={<Package size={ICON_SIZE.medium} />}
          label="товаров"
          value={slot("total", (metrics) => metrics.total)}
        />
        <VisibilityMetrics
          labels={PRODUCT_STATUS_LABEL}
          renderValue={(status) => slot(`status.${status}`, (metrics) => metrics.status[status])}
        />
        <Metric
          icon={<Tag size={ICON_SIZE.medium} />}
          label={NO_PRICE_LABEL}
          value={slot("withoutPrice", (metrics) => metrics.withoutPrice)}
        />
      </SlotGroup>
    </ResourcePageMetrics>
  );
};

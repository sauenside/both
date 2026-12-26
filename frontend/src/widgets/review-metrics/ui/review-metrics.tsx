"use client";

import { MessageSquare, Star } from "lucide-react";
import { REVIEW_STATUS_LABEL, ReviewDot, useReviewMetrics } from "@/entities/review";
import { ICON_SIZE } from "@/shared/config/icon";
import { formatNumber } from "@/shared/lib/formatters";
import { SlotGroup, useMetricSlots } from "@/shared/ui/primitives/slot-number";
import { Metric, ResourcePageMetrics } from "@/shared/ui/templates/resource-page";

const COUNTS = [
  { key: "new", status: "NEW" },
  { key: "published", status: "PUBLISHED" },
  { key: "hidden", status: "HIDDEN" },
] as const;

export const ReviewMetrics = () => {
  const query = useReviewMetrics();
  const { loading, slot } = useMetricSlots(query);
  const averageRating = query.data?.averageRating;

  return (
    <ResourcePageMetrics>
      <SlotGroup scope="reviews" loading={loading}>
        <Metric
          icon={<MessageSquare size={ICON_SIZE.medium} />}
          label="отзывов"
          value={slot("total", (metrics) => metrics.total)}
        />
        {COUNTS.map(({ key, status }) => (
          <Metric
            key={key}
            icon={<ReviewDot status={status} />}
            label={REVIEW_STATUS_LABEL[status]}
            value={slot(`status.${key}`, (metrics) => metrics.status[key])}
          />
        ))}
        {/* Дробное число барабаны не показывают, поэтому обычный текст */}
        <Metric
          icon={<Star size={ICON_SIZE.medium} />}
          label="средняя оценка"
          value={averageRating ? formatNumber(averageRating) : "—"}
        />
      </SlotGroup>
    </ResourcePageMetrics>
  );
};

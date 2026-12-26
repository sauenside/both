"use client";

import { FolderTree, GitBranch, Image as ImageIcon, Tags } from "lucide-react";
import { useCategoryMetrics } from "@/entities/category";
import { ICON_SIZE } from "@/shared/config/icon";
import { SlotGroup, useMetricSlots } from "@/shared/ui/primitives/slot-number";
import {
  Metric,
  ResourcePageMetrics,
  VisibilityMetrics,
} from "@/shared/ui/templates/resource-page";

export const CategoryMetrics = () => {
  const { loading, slot } = useMetricSlots(useCategoryMetrics());

  return (
    <ResourcePageMetrics>
      <SlotGroup scope="categories" loading={loading}>
        <Metric
          icon={<Tags size={ICON_SIZE.medium} />}
          label="категорий"
          value={slot("total", (metrics) => metrics.total)}
        />
        <Metric
          icon={<GitBranch size={ICON_SIZE.medium} />}
          label="корневых"
          value={slot("roots", (metrics) => metrics.roots)}
        />
        <VisibilityMetrics
          renderValue={(status) =>
            slot(`status.${status}`, (metrics) => metrics.status[status])
          }
        />
        <Metric
          icon="😀"
          label="эмодзи"
          value={slot("media.emoji", (metrics) => metrics.media.emoji)}
        />
        <Metric
          icon={<ImageIcon size={ICON_SIZE.medium} />}
          label="картинка"
          value={slot("media.picture", (metrics) => metrics.media.picture)}
        />
        <Metric
          icon={<FolderTree size={ICON_SIZE.medium} />}
          label="без оформления"
          value={slot("media.none", (metrics) => metrics.media.none)}
        />
      </SlotGroup>
    </ResourcePageMetrics>
  );
};

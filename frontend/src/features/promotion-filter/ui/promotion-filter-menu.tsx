import { createResourceFilterMenu } from "@/shared/ui/resource-kit";
import { PROMOTION_FILTER_SECTIONS } from "../model/filter-sections.config";
import { usePromotionFiltersStore } from "../model/filters.store";

export const PromotionFilterMenu = createResourceFilterMenu({
  useStore: usePromotionFiltersStore,
  sections: PROMOTION_FILTER_SECTIONS,
});

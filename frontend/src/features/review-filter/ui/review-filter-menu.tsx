import { createResourceFilterMenu } from "@/shared/ui/resource-kit";
import { REVIEW_FILTER_SECTIONS } from "../model/filter-sections.config";
import { useReviewFiltersStore } from "../model/filters.store";

export const ReviewFilterMenu = createResourceFilterMenu({
  useStore: useReviewFiltersStore,
  sections: REVIEW_FILTER_SECTIONS,
});

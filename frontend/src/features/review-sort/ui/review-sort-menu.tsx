import { createResourceSortMenu } from "@/shared/ui/resource-kit";
import { SORT_OPTIONS } from "../model/sort-options.config";
import { useReviewSortStore } from "../model/sort.store";

export const ReviewSortMenu = createResourceSortMenu({
  useStore: useReviewSortStore,
  options: SORT_OPTIONS,
});

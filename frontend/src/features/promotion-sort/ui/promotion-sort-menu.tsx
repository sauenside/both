import { createResourceSortMenu } from "@/shared/ui/resource-kit";
import { SORT_OPTIONS } from "../model/sort-options.config";
import { usePromotionSortStore } from "../model/sort.store";

export const PromotionSortMenu = createResourceSortMenu({
  useStore: usePromotionSortStore,
  options: SORT_OPTIONS,
});

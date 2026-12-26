import { createResourceSortMenu } from "@/shared/ui/resource-kit";
import { SORT_OPTIONS } from "../model/sort-options.config";
import { useProductSortStore } from "../model/sort.store";

export const ProductSortMenu = createResourceSortMenu({
  useStore: useProductSortStore,
  options: SORT_OPTIONS,
});

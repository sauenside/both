import { createResourceSortMenu } from "@/shared/ui/resource-kit";
import { SORT_OPTIONS } from "../model/sort-options.config";
import { useAttributeSortStore } from "../model/sort.store";

export const AttributeSortMenu = createResourceSortMenu({
  useStore: useAttributeSortStore,
  options: SORT_OPTIONS,
});

import { createResourceSortMenu } from "@/shared/ui/resource-kit";
import { SORT_OPTIONS } from "../model/sort-options.config";
import { useComponentSortStore } from "../model/sort.store";

export const ComponentSortMenu = createResourceSortMenu({
  useStore: useComponentSortStore,
  options: SORT_OPTIONS,
});

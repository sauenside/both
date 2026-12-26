import { createResourceSortMenu } from "@/shared/ui/resource-kit";
import { SORT_OPTIONS } from "../model/sort-options.config";
import { useModifierSortStore } from "../model/sort.store";

export const ModifierSortMenu = createResourceSortMenu({
  useStore: useModifierSortStore,
  options: SORT_OPTIONS,
});

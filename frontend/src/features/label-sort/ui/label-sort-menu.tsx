import { createResourceSortMenu } from "@/shared/ui/resource-kit";
import { SORT_OPTIONS } from "../model/sort-options.config";
import { useLabelSortStore } from "../model/sort.store";

export const LabelSortMenu = createResourceSortMenu({
  useStore: useLabelSortStore,
  options: SORT_OPTIONS,
});

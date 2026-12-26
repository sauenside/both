import { createResourceSortMenu } from "@/shared/ui/resource-kit";
import { SORT_OPTIONS } from "../model/sort-options.config";
import { useVacancySortStore } from "../model/sort.store";

export const VacancySortMenu = createResourceSortMenu({
  useStore: useVacancySortStore,
  options: SORT_OPTIONS,
});

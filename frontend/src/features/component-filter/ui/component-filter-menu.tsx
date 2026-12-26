import { createResourceFilterMenu } from "@/shared/ui/resource-kit";
import { COMPONENT_FILTER_SECTIONS } from "../model/filter-sections.config";
import { useComponentFiltersStore } from "../model/filters.store";

export const ComponentFilterMenu = createResourceFilterMenu({
  useStore: useComponentFiltersStore,
  sections: COMPONENT_FILTER_SECTIONS,
});

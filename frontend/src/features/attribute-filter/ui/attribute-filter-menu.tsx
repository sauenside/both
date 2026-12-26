import { createResourceFilterMenu } from "@/shared/ui/resource-kit";
import { ATTRIBUTE_FILTER_SECTIONS } from "../model/filter-sections.config";
import { useAttributeFiltersStore } from "../model/filters.store";

export const AttributeFilterMenu = createResourceFilterMenu({
  useStore: useAttributeFiltersStore,
  sections: ATTRIBUTE_FILTER_SECTIONS,
});

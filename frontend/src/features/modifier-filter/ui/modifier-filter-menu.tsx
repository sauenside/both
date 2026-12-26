import { createResourceFilterMenu } from "@/shared/ui/resource-kit";
import { MODIFIER_FILTER_SECTIONS } from "../model/filter-sections.config";
import { useModifierFiltersStore } from "../model/filters.store";

export const ModifierFilterMenu = createResourceFilterMenu({
  useStore: useModifierFiltersStore,
  sections: MODIFIER_FILTER_SECTIONS,
});

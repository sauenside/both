import { createResourceFilterMenu } from "@/shared/ui/resource-kit";
import { LABEL_FILTER_SECTIONS } from "../model/filter-sections.config";
import { useLabelFiltersStore } from "../model/filters.store";

export const LabelFilterMenu = createResourceFilterMenu({
  useStore: useLabelFiltersStore,
  sections: LABEL_FILTER_SECTIONS,
});

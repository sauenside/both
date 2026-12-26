import { createResourceFilterMenu } from "@/shared/ui/resource-kit";
import { PRODUCT_FILTER_SECTIONS } from "../model/filter-sections.config";
import { useProductFiltersStore } from "../model/filters.store";

export const ProductFilterMenu = createResourceFilterMenu({
  useStore: useProductFiltersStore,
  sections: PRODUCT_FILTER_SECTIONS,
});

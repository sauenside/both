import { createResourceFilterMenu } from "@/shared/ui/resource-kit";
import { POST_FILTER_SECTIONS } from "../model/filter-sections.config";
import { usePostFiltersStore } from "../model/filters.store";

export const PostFilterMenu = createResourceFilterMenu({
  useStore: usePostFiltersStore,
  sections: POST_FILTER_SECTIONS,
});

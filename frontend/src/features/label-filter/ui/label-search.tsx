import { createResourceSearch } from "@/shared/ui/resource-kit";
import { useLabelFiltersStore } from "../model/filters.store";

export const LabelSearch = createResourceSearch({
  useStore: useLabelFiltersStore,
  id: "label-search",
  placeholder: "поиск по названию",
});

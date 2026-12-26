import { createResourceSearch } from "@/shared/ui/resource-kit";
import { useAttributeFiltersStore } from "../model/filters.store";

export const AttributeSearch = createResourceSearch({
  useStore: useAttributeFiltersStore,
  id: "attribute-search",
  placeholder: "поиск по названию и заметке",
});

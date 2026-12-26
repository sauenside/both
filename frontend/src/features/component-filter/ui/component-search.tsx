import { createResourceSearch } from "@/shared/ui/resource-kit";
import { useComponentFiltersStore } from "../model/filters.store";

export const ComponentSearch = createResourceSearch({
  useStore: useComponentFiltersStore,
  id: "component-search",
  placeholder: "поиск по названию и заметке",
});

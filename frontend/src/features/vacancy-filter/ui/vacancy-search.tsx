import { createResourceSearch } from "@/shared/ui/resource-kit";
import { useVacancyFiltersStore } from "../model/filters.store";

export const VacancySearch = createResourceSearch({
  useStore: useVacancyFiltersStore,
  id: "vacancy-search",
  placeholder: "поиск по названию и адресу",
});

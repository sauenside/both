import { createResourceFilterMenu } from "@/shared/ui/resource-kit";
import { VACANCY_FILTER_SECTIONS } from "../model/filter-sections.config";
import { useVacancyFiltersStore } from "../model/filters.store";

export const VacancyFilterMenu = createResourceFilterMenu({
  useStore: useVacancyFiltersStore,
  sections: VACANCY_FILTER_SECTIONS,
});

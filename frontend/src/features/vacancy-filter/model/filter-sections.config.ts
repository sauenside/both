import { EMPLOYMENT_TYPES, EMPLOYMENT_TYPE_LABEL, type VacancyFilters } from "@/entities/vacancy";
import { displayFilterOptions, staticOptions, type FilterSectionConfig } from "@/shared/ui/resource-kit";

// Одно описание и для меню фильтров, и для чипов над таблицей
export const VACANCY_FILTER_SECTIONS: FilterSectionConfig<VacancyFilters>[] = [
  { key: "status", title: "статус", useOptions: displayFilterOptions },
  {
    key: "employmentType",
    title: "занятость",
    useOptions: staticOptions<VacancyFilters["employmentType"]>([
      { value: "all", label: "любая" },
      ...EMPLOYMENT_TYPES.map((type) => ({ value: type, label: EMPLOYMENT_TYPE_LABEL[type] })),
    ]),
  },
];

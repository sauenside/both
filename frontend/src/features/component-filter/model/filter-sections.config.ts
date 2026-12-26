import type { ComponentFilters } from "@/entities/component";
import { displayFilterOptions, staticOptions, type FilterSectionConfig } from "@/shared/ui/resource-kit";

// Одно описание и для меню фильтров, и для чипов над таблицей
export const COMPONENT_FILTER_SECTIONS: FilterSectionConfig<ComponentFilters>[] = [
  { key: "status", title: "статус", useOptions: displayFilterOptions },
  {
    key: "allergen",
    title: "аллерген",
    useOptions: staticOptions<ComponentFilters["allergen"]>([
      { value: "all", label: "не важно" },
      { value: "yes", label: "только аллергены" },
      { value: "no", label: "без аллергенов" },
    ]),
  },
];

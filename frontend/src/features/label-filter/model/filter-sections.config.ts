import type { LabelFilters } from "@/entities/label";
import { displayFilterOptions, type FilterSectionConfig } from "@/shared/ui/resource-kit";

// Одно описание и для меню фильтров, и для чипов над таблицей
export const LABEL_FILTER_SECTIONS: FilterSectionConfig<LabelFilters>[] = [
  { key: "status", title: "статус", useOptions: displayFilterOptions },
];

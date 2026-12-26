import type { ModifierFilters } from "@/entities/modifier";
import { staticOptions, visibilityFilterOptions, type FilterSectionConfig } from "@/shared/ui/resource-kit";

// Одно описание и для меню фильтров, и для чипов над таблицей
export const MODIFIER_FILTER_SECTIONS: FilterSectionConfig<ModifierFilters>[] = [
  { key: "status", title: "статус", useOptions: visibilityFilterOptions },
  {
    key: "selection",
    title: "выбор",
    useOptions: staticOptions<ModifierFilters["selection"]>([
      { value: "all", label: "любой" },
      { value: "required", label: "обязательный" },
      { value: "optional", label: "необязательный" },
    ]),
  },
];

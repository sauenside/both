import { ATTRIBUTE_TYPE_LABEL, attributeTypeSchema, type AttributeFilters } from "@/entities/attribute";
import { displayFilterOptions, staticOptions, type FilterSectionConfig } from "@/shared/ui/resource-kit";

// Одно описание и для меню фильтров, и для чипов над таблицей
export const ATTRIBUTE_FILTER_SECTIONS: FilterSectionConfig<AttributeFilters>[] = [
  { key: "status", title: "статус", useOptions: displayFilterOptions },
  {
    key: "type",
    title: "тип",
    useOptions: staticOptions<AttributeFilters["type"]>([
      { value: "all", label: "любой" },
      ...attributeTypeSchema.options.map((type) => ({ value: type, label: ATTRIBUTE_TYPE_LABEL[type] })),
    ]),
  },
  {
    key: "filterable",
    title: "фильтр на сайте",
    useOptions: staticOptions<AttributeFilters["filterable"]>([
      { value: "all", label: "не важно" },
      { value: "yes", label: "есть в фильтре" },
      { value: "no", label: "нет в фильтре" },
    ]),
  },
];

import { categoryPathLabel, useCategoryOptions } from "@/entities/category";
import { PRODUCT_STATUS_LABEL, type ProductFilters } from "@/entities/product";
import {
  createVisibilityFilterOptions,
  type FilterOption,
  type FilterSectionConfig,
} from "@/shared/ui/resource-kit";

const useCategoryFilterOptions = (): FilterOption<ProductFilters["categoryId"]>[] => {
  const { data: categories = [] } = useCategoryOptions();
  return [
    { value: "all", label: "все категории" },
    ...categories.map((category) => ({
      value: category.id,
      label: categoryPathLabel(category),
      icon: category.emoji ?? "",
    })),
  ];
};

// Одно описание и для меню фильтров, и для чипов над таблицей
export const PRODUCT_FILTER_SECTIONS: FilterSectionConfig<ProductFilters>[] = [
  { key: "status", title: "статус", useOptions: createVisibilityFilterOptions(PRODUCT_STATUS_LABEL) },
  { key: "categoryId", title: "категория", useOptions: useCategoryFilterOptions, scrollAfter: 1 },
];

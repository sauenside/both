import {
  DISCOUNT_TYPES,
  DISCOUNT_TYPE_LABEL,
  PROMOTION_PHASES,
  PROMOTION_PHASE_LABEL,
  type PromotionFilters,
} from "@/entities/promotion";
import { staticOptions, visibilityFilterOptions, type FilterSectionConfig } from "@/shared/ui/resource-kit";

// Одно описание и для меню фильтров, и для чипов над таблицей
export const PROMOTION_FILTER_SECTIONS: FilterSectionConfig<PromotionFilters>[] = [
  { key: "status", title: "статус", useOptions: visibilityFilterOptions },
  {
    key: "phase",
    title: "срок",
    useOptions: staticOptions<PromotionFilters["phase"]>([
      { value: "all", label: "любой" },
      ...PROMOTION_PHASES.map((phase) => ({ value: phase, label: PROMOTION_PHASE_LABEL[phase] })),
    ]),
  },
  {
    key: "discountType",
    title: "скидка",
    useOptions: staticOptions<PromotionFilters["discountType"]>([
      { value: "all", label: "любая" },
      ...DISCOUNT_TYPES.map((type) => ({ value: type, label: DISCOUNT_TYPE_LABEL[type] })),
    ]),
  },
];

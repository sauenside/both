import { REVIEW_STATUSES, REVIEW_STATUS_LABEL, ReviewDot, type ReviewFilters } from "@/entities/review";
import { staticOptions, type FilterSectionConfig } from "@/shared/ui/resource-kit";

// Одно описание и для меню фильтров, и для чипов над таблицей
export const REVIEW_FILTER_SECTIONS: FilterSectionConfig<ReviewFilters>[] = [
  {
    key: "status",
    title: "статус",
    useOptions: staticOptions<ReviewFilters["status"]>([
      { value: "all", label: "все" },
      ...REVIEW_STATUSES.map((status) => ({
        value: status,
        label: REVIEW_STATUS_LABEL[status],
        icon: <ReviewDot status={status} />,
      })),
    ]),
  },
  {
    key: "rating",
    title: "оценка",
    useOptions: staticOptions<ReviewFilters["rating"]>([
      { value: "all", label: "любая" },
      { value: "5", label: "5 звёзд" },
      { value: "4", label: "4 звезды" },
      { value: "3", label: "3 звезды" },
      { value: "2", label: "2 звезды" },
      { value: "1", label: "1 звезда" },
    ]),
  },
];

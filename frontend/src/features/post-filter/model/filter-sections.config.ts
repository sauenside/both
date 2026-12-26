import { POST_PLACES, POST_PLACE_LABEL, type PostFilters } from "@/entities/post";
import { displayFilterOptions, staticOptions, type FilterSectionConfig } from "@/shared/ui/resource-kit";

// Одно описание и для меню фильтров, и для чипов над таблицей
export const POST_FILTER_SECTIONS: FilterSectionConfig<PostFilters>[] = [
  { key: "status", title: "статус", useOptions: displayFilterOptions },
  {
    key: "place",
    title: "где видна",
    useOptions: staticOptions<PostFilters["place"]>([
      { value: "all", label: "все" },
      ...POST_PLACES.map((place) => ({ value: place, label: POST_PLACE_LABEL[place] })),
    ]),
  },
];

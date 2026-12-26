import { createResourceSearch } from "@/shared/ui/resource-kit";
import { usePromotionFiltersStore } from "../model/filters.store";

export const PromotionSearch = createResourceSearch({
  useStore: usePromotionFiltersStore,
  id: "promotion-search",
  placeholder: "поиск по названию и адресу",
});

import { createResourceSearch } from "@/shared/ui/resource-kit";
import { useReviewFiltersStore } from "../model/filters.store";

export const ReviewSearch = createResourceSearch({
  useStore: useReviewFiltersStore,
  id: "review-search",
  placeholder: "поиск по имени, тексту и контакту",
});

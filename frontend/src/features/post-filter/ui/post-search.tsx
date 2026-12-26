import { createResourceSearch } from "@/shared/ui/resource-kit";
import { usePostFiltersStore } from "../model/filters.store";

export const PostSearch = createResourceSearch({
  useStore: usePostFiltersStore,
  id: "post-search",
  placeholder: "поиск по заголовку",
});

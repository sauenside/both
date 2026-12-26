import { createResourceSearch } from "@/shared/ui/resource-kit";
import { useProductFiltersStore } from "../model/filters.store";

export const ProductSearch = createResourceSearch({
  useStore: useProductFiltersStore,
  id: "product-search",
  placeholder: "поиск по названию, адресу и артикулу",
});

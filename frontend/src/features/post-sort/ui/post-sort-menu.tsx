import { createResourceSortMenu } from "@/shared/ui/resource-kit";
import { SORT_OPTIONS } from "../model/sort-options.config";
import { usePostSortStore } from "../model/sort.store";

export const PostSortMenu = createResourceSortMenu({
  useStore: usePostSortStore,
  options: SORT_OPTIONS,
});

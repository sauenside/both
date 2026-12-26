import { createResourceHooks } from "@/shared/api/factories";
import { businessApi } from "./business.api";
import { businessKeys } from "./business.keys";

// Наибольшая страница API: филиалы нужны сразу все, среди них ищется филиал по умолчанию
const PAGE_SIZE = 100;

export const businessHooks = createResourceHooks({
  keys: businessKeys,
  api: businessApi,
  toParams: (_query: null, cursor) => ({ cursor, limit: PAGE_SIZE }),
});

export const useBusinessList = () => businessHooks.useList(null);

export const useBusiness = businessHooks.useDetail;

// Филиал, чей каталог в этой админке: у него берётся адрес сайта
export const useDefaultBusiness = () => {
  const { data, isPending, isError } = useBusinessList();
  const business = data?.pages.flatMap((page) => page.items).find(({ isDefault }) => isDefault);

  return { business, isPending, isError };
};

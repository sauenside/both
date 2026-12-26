"use client";

import { useDelayedValue } from "@/shared/lib/hooks";
import type { FiltersStore, FiltersValue } from "@/shared/lib/stores";
import { SearchField } from "../controls/search-field";

type ResourceSearchConfig<F extends FiltersValue> = {
  useStore: FiltersStore<F>;
  id: string;
  placeholder: string;
};

// Поиск, привязанный к хранилищу фильтров ресурса: в хранилище, а значит и в запрос, текст попадает после паузы
export const createResourceSearch = <F extends FiltersValue>({ useStore, id, placeholder }: ResourceSearchConfig<F>) => {
  const ResourceSearch = () => {
    const search = useStore((state) => state.search);
    const setFilter = useStore((state) => state.setFilter);
    const [text, setText] = useDelayedValue(search, (value) => setFilter("search", value as F["search"]));

    return <SearchField id={id} value={text} placeholder={placeholder} onChange={setText} />;
  };

  return ResourceSearch;
};

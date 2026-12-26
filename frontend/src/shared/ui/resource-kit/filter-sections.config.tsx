import type { ReactNode } from "react";
import {
  DISPLAY_LABEL,
  DISPLAY_STATUSES,
  VISIBILITY_LABEL,
  VISIBILITY_STATUSES,
  type DisplayStatusValue,
  type VisibilityLabels,
  type VisibilityStatus,
} from "@/shared/lib/visibility";
import type { FiltersValue } from "@/shared/lib/stores";
import { DisplayDot, VisibilityDot } from "../primitives/visibility-status";

export type FilterOption<V extends string = string> = {
  value: V;
  label: string;
  icon?: ReactNode;
};

type SectionFor<F extends FiltersValue, K extends keyof F & string> = {
  key: K;
  title: string;
  // Хук, а не массив: варианты могут приходить с сервера (например, список корневых категорий)
  useOptions: () => FilterOption<F[K] & string>[];
  // Варианты после этого индекса уходят в прокручиваемый участок
  scrollAfter?: number;
};

// Раздел меню фильтров и чип активного фильтра строятся из одного описания
export type FilterSectionConfig<F extends FiltersValue> = {
  [K in Exclude<keyof F, "search"> & string]: SectionFor<F, K>;
}[Exclude<keyof F, "search"> & string];

// Для разделов с постоянным списком вариантов
export const staticOptions =
  <V extends string>(options: FilterOption<V>[]) =>
  () =>
    options;

// Раздел «Статус» со своими подписями, например «в наличии» у товара
export const createVisibilityFilterOptions = (labels: VisibilityLabels) =>
  staticOptions<"all" | VisibilityStatus>([
    { value: "all", label: "все" },
    ...VISIBILITY_STATUSES.map((status) => ({
      value: status,
      label: labels[status],
      icon: <VisibilityDot status={status} />,
    })),
  ]);

// Раздел «Статус» одинаковый для остальных ресурсов с видимостью
export const visibilityFilterOptions = createVisibilityFilterOptions(VISIBILITY_LABEL);

const DISPLAY_OPTIONS: FilterOption<"all" | DisplayStatusValue>[] = [
  { value: "all", label: "все" },
  ...DISPLAY_STATUSES.map((status) => ({
    value: status,
    label: DISPLAY_LABEL[status],
    icon: <DisplayDot status={status} />,
  })),
];

// То же для ресурсов, которые можно только показать или скрыть
export const displayFilterOptions = staticOptions(DISPLAY_OPTIONS);

import { http } from "@/shared/api/client";
import { createResourceApi, type ResourceApi } from "@/shared/api/factories";
import { bulkResultSchema } from "@/shared/api/schemas";
import type { SortValue } from "@/shared/lib/stores";
import {
  reviewMetricsSchema,
  reviewPageSchema,
  reviewSchema,
  type Review,
  type ReviewInput,
  type ReviewMetrics,
  type ReviewPage,
  type ReviewStatus,
} from "../model/schemas";

export type ReviewFilters = {
  search: string;
  status: "all" | ReviewStatus;
  rating: "all" | "5" | "4" | "3" | "2" | "1";
};

export type ReviewSortKey = "createdAt" | "rating" | "updatedAt";

export type ReviewListQuery = {
  filters: ReviewFilters;
  sort: SortValue<ReviewSortKey>;
};

type ReviewListParams = ReviewListQuery & {
  cursor: string | null;
  limit: number;
};

// Общий CRUD из фабрики + статистика
export type ReviewApi = ResourceApi<Review, ReviewPage, ReviewInput, ReviewListParams> & {
  metrics: () => Promise<ReviewMetrics>;
};

const PATH = "/reviews";

export const reviewApi: ReviewApi = {
  ...createResourceApi<Review, ReviewPage, ReviewInput, ReviewListParams>({
    path: PATH,
    itemSchema: reviewSchema,
    pageSchema: reviewPageSchema,
    toSearchParams: ({ filters, sort, cursor, limit }) => ({
      search: filters.search.trim() || undefined,
      status: filters.status === "all" ? undefined : filters.status,
      rating: filters.rating === "all" ? undefined : filters.rating,
      sortBy: sort.key,
      sortOrder: sort.order,
      cursor: cursor ?? undefined,
      limit,
    }),
  }),
  // Общее меню действий говорит «показать» и «скрыть», у отзыва это статус
  bulkUpdate: async ({ ids, isEnabled }) => {
    const status: ReviewStatus = isEnabled ? "PUBLISHED" : "HIDDEN";
    return bulkResultSchema.parse((await http.patch(`${PATH}/bulk`, { ids, status })).data);
  },
  metrics: async () => reviewMetricsSchema.parse((await http.get(`${PATH}/metrics`)).data),
};

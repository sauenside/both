import { Injectable } from "@nestjs/common";
import { containsAny, Prisma, PrismaService, ReviewStatus, type DbClient } from "@/shared/database";
import { toStableOrderBy } from "@/shared/pagination";
import type { ReviewSortField } from "./dto/review-list-query.dto";

const SEARCH_FIELDS = ["authorName", "content", "contact"] as const;

export type ReviewFilter = {
  search?: string;
  status?: ReviewStatus;
  rating?: number;
};

export type ReviewSort = {
  sortBy: ReviewSortField;
  sortOrder: Prisma.SortOrder;
};

type ReviewPage = {
  skip: number;
  take: number;
};

type ReviewMetricsRow = {
  total: number;
  new: number;
  published: number;
  hidden: number;
  averageRating: number | null;
};

const VISIBLE = { status: ReviewStatus.PUBLISHED } satisfies Prisma.ReviewWhereInput;

@Injectable()
export class ReviewRepository {
  constructor(private readonly prisma: PrismaService) {}

  transaction<T>(callback: (client: DbClient) => Promise<T>) {
    return this.prisma.$transaction(callback);
  }

  findPage({ search, ...fields }: ReviewFilter, { sortBy, sortOrder }: ReviewSort, page: ReviewPage) {
    const where: Prisma.ReviewWhereInput = { AND: [fields, containsAny(SEARCH_FIELDS, search)] };

    return this.prisma.$transaction([
      this.prisma.review.findMany({ where, orderBy: toStableOrderBy({ [sortBy]: sortOrder }), ...page }),
      this.prisma.review.count({ where }),
    ]);
  }

  // Показанные отзывы, свежие сверху, и средняя оценка по ним всем, а не только по этой порции
  findVisiblePage(page: ReviewPage) {
    return this.prisma.$transaction([
      this.prisma.review.findMany({ where: VISIBLE, orderBy: toStableOrderBy({ createdAt: "desc" }), ...page }),
      this.prisma.review.aggregate({ where: VISIBLE, _count: true, _avg: { rating: true } }),
    ]);
  }

  // Все счётчики одним запросом: база далеко, каждое обращение стоит сотни миллисекунд
  async countMetrics() {
    const [row] = await this.prisma.$queryRaw<ReviewMetricsRow[]>`
      SELECT
        count(*)::int AS total,
        count(*) FILTER (WHERE "status" = 'NEW')::int AS new,
        count(*) FILTER (WHERE "status" = 'PUBLISHED')::int AS published,
        count(*) FILTER (WHERE "status" = 'HIDDEN')::int AS hidden,
        (avg("rating") FILTER (WHERE "status" = 'PUBLISHED'))::float8 AS "averageRating"
      FROM "Review"
    `;
    return row;
  }

  findById(id: string) {
    return this.prisma.review.findUnique({ where: { id } });
  }

  findIds(ids: string[], client: DbClient) {
    return client.review.findMany({ where: { id: { in: ids } }, select: { id: true } });
  }

  create(data: Prisma.ReviewUncheckedCreateInput) {
    return this.prisma.review.create({ data });
  }

  update(id: string, data: Prisma.ReviewUncheckedUpdateInput) {
    return this.prisma.review.update({ where: { id }, data });
  }

  updateMany(ids: string[], data: Prisma.ReviewUpdateManyMutationInput, client: DbClient) {
    return client.review.updateMany({ where: { id: { in: ids } }, data });
  }

  deleteMany(ids: string[], client: DbClient) {
    return client.review.deleteMany({ where: { id: { in: ids } } });
  }
}

import { Injectable } from "@nestjs/common";
import type { BulkIdsDto } from "@/shared/dto";
import { assertAllFound } from "@/shared/errors";
import { toCursorPage, toPrismaPage, type CursorQuery } from "@/shared/pagination";
import type { BulkReviewStatusDto } from "./dto/bulk-review-status.dto";
import type { CreateReviewDto } from "./dto/create-review.dto";
import type { ReviewListQuery } from "./dto/review-list-query.dto";
import type { UpdateReviewDto } from "./dto/update-review.dto";
import { ReviewError } from "./review.errors";
import { toAverageRating, toClientReview } from "./review.mapper";
import { ReviewRepository } from "./review.repository";

@Injectable()
export class ReviewService {
  constructor(private readonly reviewRepository: ReviewRepository) {}

  async list(query: ReviewListQuery) {
    const { search, status, rating, sortBy, sortOrder } = query;
    const [reviews, total] = await this.reviewRepository.findPage(
      { search, status, rating },
      { sortBy, sortOrder },
      toPrismaPage(query),
    );
    return toCursorPage(reviews, total, query);
  }

  async getMetrics() {
    const { total, averageRating, ...status } = await this.reviewRepository.countMetrics();
    return { total, status, averageRating: toAverageRating(averageRating) };
  }

  async getById(id: string) {
    const review = await this.reviewRepository.findById(id);
    if (!review) throw ReviewError.notFound();
    return review;
  }

  async update(id: string, dto: UpdateReviewDto) {
    await this.getById(id);
    return this.reviewRepository.update(id, dto);
  }

  async remove(id: string) {
    await this.bulkDelete({ ids: [id] });
  }

  bulkUpdate({ ids, status }: BulkReviewStatusDto) {
    return this.reviewRepository.transaction(async (client) => {
      assertAllFound(ids, await this.reviewRepository.findIds(ids, client), ReviewError.notFound);
      const { count } = await this.reviewRepository.updateMany(ids, { status }, client);
      return { count };
    });
  }

  bulkDelete({ ids }: BulkIdsDto) {
    return this.reviewRepository.transaction(async (client) => {
      assertAllFound(ids, await this.reviewRepository.findIds(ids, client), ReviewError.notFound);
      const { count } = await this.reviewRepository.deleteMany(ids, client);
      return { count };
    });
  }

  async listVisible(query: CursorQuery) {
    const [reviews, { _count, _avg }] = await this.reviewRepository.findVisiblePage(toPrismaPage(query));
    return {
      ...toCursorPage(reviews.map(toClientReview), _count, query),
      averageRating: toAverageRating(_avg.rating),
    };
  }

  // Новый отзыв ждёт решения админа, поэтому сайту его не возвращаем
  async submit(dto: CreateReviewDto) {
    await this.reviewRepository.create(dto);
  }
}

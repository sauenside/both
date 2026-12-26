import { Module } from "@nestjs/common";
import { ReviewController, SecretReviewController } from "./review.controller";
import { ReviewRepository } from "./review.repository";
import { ReviewService } from "./review.service";

@Module({
  controllers: [ReviewController, SecretReviewController],
  providers: [ReviewService, ReviewRepository],
})
export class ReviewModule {}

import { z } from "zod";
import { createZodDto, optionalTextSchema } from "@/shared/zod";
import { ratingSchema } from "./rating.schema";

// Отзыв с сайта: статус и ответ отсюда задать нельзя
export const createReviewSchema = z.strictObject({
  authorName: z.string().trim().min(1).max(100),
  // Любая запись: «@aigul», ссылка или номер
  contact: optionalTextSchema(100),
  rating: ratingSchema,
  content: optionalTextSchema(2000),
});

export class CreateReviewDto extends createZodDto(createReviewSchema) {}

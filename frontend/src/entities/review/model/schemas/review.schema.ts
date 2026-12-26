import { z } from "zod";
import { cursorPageSchema, type CursorPage } from "@/shared/api/schemas";
import { recordShape } from "@/shared/lib/schemas";

// Новый ждёт решения, на сайте видны только показанные
export const reviewStatusSchema = z.enum(["NEW", "PUBLISHED", "HIDDEN"]);

export type ReviewStatus = z.infer<typeof reviewStatusSchema>;

export const reviewSchema = z.object({
  ...recordShape,
  authorName: z.string(),
  // Как связаться, на сайте не показывается
  contact: z.string().nullable(),
  // От 1 до 5
  rating: z.number().int(),
  content: z.string().nullable(),
  // Ответ заведения
  reply: z.string().nullable(),
  status: reviewStatusSchema,
});

export type Review = z.infer<typeof reviewSchema>;

export const reviewPageSchema = cursorPageSchema(reviewSchema);

export type ReviewPage = CursorPage<Review>;

// Статистика по всем отзывам, без учёта фильтров
export const reviewMetricsSchema = z.object({
  total: z.number().int(),
  status: z.object({
    new: z.number().int(),
    published: z.number().int(),
    hidden: z.number().int(),
  }),
  // По показанным отзывам, как на сайте; null — таких ещё нет
  averageRating: z.number().nullable(),
});

export type ReviewMetrics = z.infer<typeof reviewMetricsSchema>;

// Слова и оценку покупателя изменить нельзя
const reviewInputSchema = reviewSchema.pick({ reply: true, status: true });

export type ReviewInput = z.infer<typeof reviewInputSchema>;

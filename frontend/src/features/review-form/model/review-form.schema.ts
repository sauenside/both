import { z } from "zod";
import { reviewStatusSchema, type Review, type ReviewInput } from "@/entities/review";

// Та же граница проверяется на сервере
const REPLY_MAX = 2000;

export const REVIEW_RULE_MESSAGES = {
  replyTooLong: `не длиннее ${REPLY_MAX} символов`,
} as const;

export const reviewFormSchema = z.object({
  reply: z.string().max(REPLY_MAX, REVIEW_RULE_MESSAGES.replyTooLong),
  status: reviewStatusSchema,
});

export type ReviewFormValues = z.infer<typeof reviewFormSchema>;

export const toFormValues = ({ reply, status }: Review): ReviewFormValues => ({ reply: reply ?? "", status });

// Пустой ответ сервер хранит как null
export const toReviewInput = ({ reply, status }: ReviewFormValues): ReviewInput => ({
  reply: reply.trim() || null,
  status,
});

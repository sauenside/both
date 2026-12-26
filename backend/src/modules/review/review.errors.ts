import { AppError, toIdFields } from "@/shared/errors";

export const ReviewError = {
  notFound: (ids?: string[]) =>
    AppError.notFound("review not found", "REVIEW_NOT_FOUND", ids && toIdFields(ids, "not found")),
};

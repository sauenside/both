import { useForm } from "@tanstack/react-form";
import { reviewFormSchema, type ReviewFormValues } from "./review-form.schema";

// Проверка zod-схемой при отправке; ошибки попадают в поля по их путям
export const useReviewForm = (defaultValues: ReviewFormValues) =>
  useForm({ defaultValues, validators: { onSubmit: reviewFormSchema } });

export type ReviewForm = ReturnType<typeof useReviewForm>;

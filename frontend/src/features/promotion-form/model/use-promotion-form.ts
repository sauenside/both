import { useForm } from "@tanstack/react-form";
import type { Lang } from "@/shared/config/langs";
import { createPromotionFormSchema, type PromotionFormValues } from "./promotion-form.schema";

// Проверка zod-схемой при отправке; ошибки попадают в поля по их путям
export const usePromotionForm = (defaultValues: PromotionFormValues, requiredLangs: readonly Lang[]) =>
  useForm({
    defaultValues,
    validators: { onSubmit: createPromotionFormSchema(requiredLangs) },
  });

export type PromotionForm = ReturnType<typeof usePromotionForm>;

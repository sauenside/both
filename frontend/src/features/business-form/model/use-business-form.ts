import { useForm } from "@tanstack/react-form";
import type { Lang } from "@/shared/config/langs";
import { createBusinessFormSchema, type BusinessFormValues } from "./business-form.schema";

// Проверка zod-схемой при отправке; ошибки попадают в поля по их путям
export const useBusinessForm = (defaultValues: BusinessFormValues, requiredLangs: readonly Lang[]) =>
  useForm({
    defaultValues,
    validators: { onSubmit: createBusinessFormSchema(requiredLangs) },
  });

export type BusinessForm = ReturnType<typeof useBusinessForm>;

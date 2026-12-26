import { useForm } from "@tanstack/react-form";
import type { Lang } from "@/shared/config/langs";
import { createProductFormSchema, type GetAvailable, type ProductFormValues } from "./product-form.schema";

// Проверка zod-схемой при отправке; ошибки попадают в поля по их путям
export const useProductForm = (
  defaultValues: ProductFormValues,
  requiredLangs: readonly Lang[],
  defaultLang: Lang,
  getAvailable: GetAvailable,
) =>
  useForm({
    defaultValues,
    validators: { onSubmit: createProductFormSchema(requiredLangs, defaultLang, getAvailable) },
  });

export type ProductForm = ReturnType<typeof useProductForm>;

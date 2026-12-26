import { useForm } from "@tanstack/react-form";
import type { Lang } from "@/shared/config/langs";
import { createAttributeFormSchema, type AttributeFormValues } from "./attribute-form.schema";

// Проверка zod-схемой при отправке; ошибки попадают в поля по их путям
export const useAttributeForm = (
  defaultValues: AttributeFormValues,
  requiredLangs: readonly Lang[],
  defaultLang: Lang,
) =>
  useForm({
    defaultValues,
    validators: { onSubmit: createAttributeFormSchema(requiredLangs, defaultLang) },
  });

export type AttributeForm = ReturnType<typeof useAttributeForm>;

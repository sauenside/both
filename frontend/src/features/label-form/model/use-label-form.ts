import { useForm } from "@tanstack/react-form";
import type { Lang } from "@/shared/config/langs";
import { createLabelFormSchema, type LabelFormValues } from "./label-form.schema";

// Проверка zod-схемой при отправке; ошибки попадают в поля по их путям
export const useLabelForm = (defaultValues: LabelFormValues, requiredLangs: readonly Lang[]) =>
  useForm({
    defaultValues,
    validators: { onSubmit: createLabelFormSchema(requiredLangs) },
  });

export type LabelForm = ReturnType<typeof useLabelForm>;

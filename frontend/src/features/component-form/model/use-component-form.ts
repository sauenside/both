import { useForm } from "@tanstack/react-form";
import type { Lang } from "@/shared/config/langs";
import { createComponentFormSchema, type ComponentFormValues } from "./component-form.schema";

// Проверка zod-схемой при отправке; ошибки попадают в поля по их путям
export const useComponentForm = (defaultValues: ComponentFormValues, requiredLangs: readonly Lang[]) =>
  useForm({
    defaultValues,
    validators: { onSubmit: createComponentFormSchema(requiredLangs) },
  });

export type ComponentForm = ReturnType<typeof useComponentForm>;

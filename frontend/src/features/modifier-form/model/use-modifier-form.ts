import { useForm } from "@tanstack/react-form";
import type { Lang } from "@/shared/config/langs";
import { createModifierFormSchema, type ModifierFormValues } from "./modifier-form.schema";

// Проверка zod-схемой при отправке; ошибки попадают в поля по их путям
export const useModifierForm = (
  defaultValues: ModifierFormValues,
  requiredLangs: readonly Lang[],
  defaultLang: Lang,
) =>
  useForm({
    defaultValues,
    validators: { onSubmit: createModifierFormSchema(requiredLangs, defaultLang) },
  });

export type ModifierForm = ReturnType<typeof useModifierForm>;

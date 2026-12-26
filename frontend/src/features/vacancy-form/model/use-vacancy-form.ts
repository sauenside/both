import { useForm } from "@tanstack/react-form";
import type { Lang } from "@/shared/config/langs";
import { createVacancyFormSchema, type VacancyFormValues } from "./vacancy-form.schema";

// Проверка zod-схемой при отправке; ошибки попадают в поля по их путям
export const useVacancyForm = (defaultValues: VacancyFormValues, requiredLangs: readonly Lang[]) =>
  useForm({
    defaultValues,
    validators: { onSubmit: createVacancyFormSchema(requiredLangs) },
  });

export type VacancyForm = ReturnType<typeof useVacancyForm>;

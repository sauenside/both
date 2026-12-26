import { useForm } from "@tanstack/react-form";
import type { Lang } from "@/shared/config/langs";
import { createPostFormSchema, type PostFormValues } from "./post-form.schema";

// Проверка zod-схемой при отправке; ошибки попадают в поля по их путям
export const usePostForm = (defaultValues: PostFormValues, requiredLangs: readonly Lang[]) =>
  useForm({
    defaultValues,
    validators: { onSubmit: createPostFormSchema(requiredLangs) },
  });

export type PostForm = ReturnType<typeof usePostForm>;

import type { ReviewFormValues } from "./review-form.schema";

export type FormTab = "main" | "info";

export const FORM_TABS: { value: FormTab; label: string }[] = [
  { value: "main", label: "отзыв" },
  { value: "info", label: "информация" },
];

// На какой вкладке поле: туда переключаемся, если в нём ошибка
export const FIELD_TAB: Partial<Record<keyof ReviewFormValues, FormTab>> = { reply: "main" };

// Подписи полей в уведомлении об ошибках
export const FIELD_LABEL: Partial<Record<keyof ReviewFormValues, string>> = { reply: "ответ" };

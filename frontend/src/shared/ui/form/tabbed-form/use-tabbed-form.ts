"use client";

import { useEffect, useId, useState, type SubmitEvent } from "react";
import { getApiErrorMessage, type ApiErrorMessages } from "@/shared/api/schemas";
import { clearFieldErrors, fieldError, type AnyForm, type FieldErrors } from "@/shared/lib/form";
import type { TabItem } from "../../navigation/tabs";
import { toast } from "../../overlays/toast";

type UseTabbedFormOptions<TValues, TTab extends string, TResult> = {
  form: AnyForm;
  // Вкладки, которые видны сейчас (например, «Информация» только при изменении)
  tabs: ReadonlyArray<Omit<TabItem<TTab>, "warning">>;
  initialTab: TTab;
  // Оранжевая точка на вкладке, где что-то не заполнено
  warnings: Partial<Record<TTab, boolean>>;
  // Поле формы → вкладка: туда переключаемся, если в поле ошибка
  fieldTab: Partial<Record<keyof TValues & string, TTab>>;
  // Подписи полей для уведомления об ошибках, в порядке формы: «название қазақша: введите название»
  fieldLabels: Partial<Record<keyof TValues & string, string>>;
  serverErrors: (error: unknown) => FieldErrors;
  errorMessages?: ApiErrorMessages;
  // Уведомление после сохранения, например «Категория «Кофе» создана»
  savedMessage: string;
  // Создание или изменение — решает сущность
  save: (values: TValues) => Promise<TResult>;
  // Получает то, что вернуло сохранение, например созданную запись
  onSaved: (result: TResult) => void;
};

// Одна строка — пояснением, несколько — списком
const toastBody = (lines: string[]) => (lines.length === 1 ? { text: lines[0] } : { items: lines });

// Поле, внутри которого стоит ошибка: «variants[3].sku» → «variants»
const rootField = (path: string) => path.split(/[.[]/)[0];

// Механика формы записи с вкладками: точки на вкладках, проверка, сохранение, ошибки сервера у полей.
// Тексты ошибок уходят в уведомления, у полей остаётся красная рамка.
// Не знает, где стоит форма и что делать после сохранения: это решает страница
export const useTabbedForm = <TValues, TTab extends string, TResult>({
  form,
  tabs,
  initialTab,
  warnings,
  fieldTab,
  fieldLabels,
  serverErrors,
  errorMessages,
  savedMessage,
  save,
  onSaved,
}: UseTabbedFormOptions<TValues, TTab, TResult>) => {
  const [tab, setTab] = useState<TTab>(initialTab);
  const [saving, setSaving] = useState(false);
  // Одно уведомление об ошибке на форму: новая попытка заменяет прежнее, закрытая форма убирает его
  const toastId = `tabbed-form-${useId()}`;

  useEffect(() => () => toast.dismiss(toastId), [toastId]);

  // Ошибка сервера живёт в errorMap.onServer поля, рядом с ошибками проверки формы
  const setServerErrors = (errors: FieldErrors) => {
    for (const [field, message] of Object.entries(errors)) {
      form.setFieldMeta(field, (meta) => ({ ...meta, errorMap: { ...meta?.errorMap, onServer: message } }));
    }
  };

  // Поля с ошибками в порядке формы и текст каждой ошибки
  const findErrors = () => {
    const fields = new Set([...Object.keys(fieldLabels), ...Object.keys(form.state.fieldMeta)]);
    return [...fields].flatMap((field) => {
      const message = fieldError(form.getFieldMeta(field)?.errors ?? []);
      return message ? [{ field, message }] : [];
    });
  };

  type FoundError = ReturnType<typeof findErrors>[number];

  const errorLines = (errors: FoundError[]) => {
    const labels: Partial<Record<string, string>> = fieldLabels;
    return errors.map(({ field, message }) => (labels[field] ? `${labels[field]}: ${message}` : message));
  };

  const openErrorTab = (errors: FoundError[]) => {
    const tabByField: Partial<Record<string, TTab>> = fieldTab;
    const errorTab = errors.map(({ field }) => tabByField[rootField(field)]).find(Boolean);
    if (errorTab) setTab(errorTab);
  };

  const visibleTabs = tabs.map((item) => ({ ...item, warning: warnings[item.value] }));

  const submit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    toast.dismiss(toastId);
    // Сама форма прошлые ошибки не снимает: пока у поля есть старая ошибка, общие правила заново не проверяются,
    // и ошибка, исправленная в другом поле, осталась бы навсегда
    clearFieldErrors(form);

    await form.handleSubmit();
    // Проверка не прошла: перечисляем поля и открываем вкладку, где что-то не так
    if (!form.state.isValid) {
      const errors = findErrors();
      toast.error("проверьте поля", { id: toastId, ...toastBody(errorLines(errors)) });
      openErrorTab(errors);
      return;
    }

    setSaving(true);
    try {
      const result = await save(form.state.values as TValues);
      toast.success(savedMessage);
      onSaved(result);
    } catch (caught) {
      // Отклонённые поля — красной рамкой, их ошибки — в уведомлении, и открываем вкладку первого
      setServerErrors(serverErrors(caught));
      const errors = findErrors();
      toast.error("не сохранено", {
        id: toastId,
        ...(errors.length > 0
          ? toastBody(errorLines(errors))
          : { text: getApiErrorMessage(caught, errorMessages) }),
      });
      openErrorTab(errors);
    } finally {
      setSaving(false);
    }
  };

  return {
    tab,
    setTab,
    tabs: visibleTabs,
    submit,
    saving,
  };
};

export type TabbedFormController<TTab extends string> = ReturnType<typeof useTabbedForm<unknown, TTab, unknown>>;

"use client";

import { useMemo } from "react";
import { useStore } from "@tanstack/react-form";
import { REVIEW_ERROR_MESSAGES, useUpdateReview, type Review } from "@/entities/review";
import { useLeaveGuard } from "@/shared/ui/form/leave-guard";
import { RecordInfo } from "@/shared/ui/form/record-info";
import { TabbedForm, useTabbedForm } from "@/shared/ui/form/tabbed-form";
import { Rating } from "@/shared/ui/primitives/rating";
import { toServerFieldErrors } from "../lib/to-server-field-errors";
import { FIELD_LABEL, FIELD_TAB, FORM_TABS } from "../model/form-tabs.config";
import { toFormValues, toReviewInput, type ReviewFormValues } from "../model/review-form.schema";
import { useReviewForm } from "../model/use-review-form";
import { MainTab } from "./tabs/main-tab";

type ReviewFormProps = {
  review: Review;
  // «Отмена»: несохранённые изменения сначала подтверждаются
  onCancel: () => void;
};

// Отзыв на странице: ответить, показать или скрыть
export const ReviewForm = ({ review, onCancel }: ReviewFormProps) => {
  const updateReview = useUpdateReview();

  // Значения, с которыми форма открылась; после сохранения — новые значения записи
  const initialValues = useMemo(() => toFormValues(review), [review]);
  const form = useReviewForm(initialValues);
  const values = useStore(form.store, (state) => state.values);
  const changed = JSON.stringify(values) !== JSON.stringify(initialValues);
  const confirmLeave = useLeaveGuard(changed);

  const controller = useTabbedForm({
    form,
    tabs: FORM_TABS,
    initialTab: "main",
    warnings: {},
    fieldTab: FIELD_TAB,
    fieldLabels: FIELD_LABEL,
    serverErrors: toServerFieldErrors,
    errorMessages: REVIEW_ERROR_MESSAGES,
    savedMessage: "отзыв сохранён",
    save: (formValues: ReviewFormValues) =>
      updateReview.mutateAsync({ id: review.id, input: toReviewInput(formValues) }),
    // Сервер убирает лишние пробелы: форма показывает сохранённое
    onSaved: (saved) => form.reset(toFormValues(saved)),
  });

  return (
    <TabbedForm
      controller={controller}
      title={review.authorName}
      subtitle={<Rating value={review.rating} />}
      submitLabel="сохранить"
      onCancel={() => confirmLeave(onCancel)}
      panels={{
        main: <MainTab form={form} review={review} />,
        info: <RecordInfo record={review} />,
      }}
    />
  );
};

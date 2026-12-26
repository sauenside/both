import { REVIEW_STATUSES, REVIEW_STATUS_LABEL, type Review } from "@/entities/review";
import { Segmented } from "@/shared/ui/controls/segmented";
import { Textarea } from "@/shared/ui/controls/textarea";
import { Field } from "@/shared/ui/form/field";
import { Hint } from "@/shared/ui/primitives/hint";
import type { ReviewForm } from "../../model/use-review-form";
import "./main-tab.css";

const STATUS_OPTIONS = REVIEW_STATUSES.map((value) => ({ value, label: REVIEW_STATUS_LABEL[value] }));

type MainTabProps = {
  form: ReviewForm;
  review: Review;
};

// Что написал покупатель, показывать ли это на сайте и что ответить
export const MainTab = ({ form, review }: MainTabProps) => (
  <>
    <Field label="отзыв">
      {review.content ? (
        <div className="plain-text">{review.content}</div>
      ) : (
        <Hint>покупатель поставил только оценку</Hint>
      )}
    </Field>

    {review.contact && (
      <Field label="контакт" hint="на сайте его не видно">
        <div className="plain-text">{review.contact}</div>
      </Field>
    )}

    <form.Field name="status">
      {(field) => (
        <Field label="на сайте" hint="видны только показанные отзывы">
          <Segmented
            options={STATUS_OPTIONS}
            value={field.state.value}
            onChange={(value) => field.handleChange(value)}
          />
        </Field>
      )}
    </form.Field>

    <form.Field name="reply">
      {(field) => (
        <Field label="ответ" htmlFor="review-reply" hint="необязательно, его увидят под отзывом">
          <Textarea
            id="review-reply"
            rows={6}
            value={field.state.value}
            placeholder="спасибо, что поделились"
            invalid={field.state.meta.errors.length > 0}
            onChange={(event) => field.handleChange(event.target.value)}
          />
        </Field>
      )}
    </form.Field>
  </>
);

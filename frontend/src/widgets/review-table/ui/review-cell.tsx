import type { Review } from "@/entities/review";
import { TEXT_CASE } from "@/shared/config/text-case";
import { formatText, truncate } from "@/shared/lib/formatters";
import { Rating } from "@/shared/ui/primitives/rating";
import { TextCell } from "@/shared/ui/primitives/text-cell";

const CONTENT_LENGTH = 60;

// Кто написал, начало отзыва и оценка
export const ReviewCell = ({ review: { authorName, content, rating } }: { review: Review }) => (
  <TextCell strong hint={content && truncate(content, CONTENT_LENGTH)} extra={<Rating value={rating} />}>
    {formatText(authorName, TEXT_CASE.name)}
  </TextCell>
);

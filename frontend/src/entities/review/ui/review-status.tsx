import { Dot, type DotTone } from "@/shared/ui/primitives/dot";
import { StatusText } from "@/shared/ui/primitives/status-text";
import { REVIEW_STATUS_LABEL } from "../model/review.config";
import type { ReviewStatus as Status } from "../model/schemas";

// Новый заметнее остальных: он ждёт решения
const TONE: Record<Status, DotTone> = {
  NEW: "warning",
  PUBLISHED: "success",
  HIDDEN: "muted",
};

export const ReviewDot = ({ status }: { status: Status }) => <Dot tone={TONE[status]} />;

export const ReviewStatus = ({ status }: { status: Status }) => (
  <StatusText tone={TONE[status]}>{REVIEW_STATUS_LABEL[status]}</StatusText>
);

import {
  REVIEW_ERROR_MESSAGES,
  REVIEW_NOUNS,
  useBulkDeleteReviews,
  useBulkUpdateReviews,
} from "@/entities/review";
import { DISPLAY_ACTIONS, createResourceActionsMenu } from "@/shared/ui/resource-kit";
import { useReviewSelection, type SelectedReview } from "../model/selection.store";

export const ReviewActionsMenu = createResourceActionsMenu<SelectedReview>({
  useSelection: useReviewSelection,
  useBulkUpdate: useBulkUpdateReviews,
  useBulkDelete: useBulkDeleteReviews,
  bulkActions: DISPLAY_ACTIONS,
  getLabel: ({ authorName }) => authorName,
  nouns: REVIEW_NOUNS,
  errorMessages: REVIEW_ERROR_MESSAGES,
});

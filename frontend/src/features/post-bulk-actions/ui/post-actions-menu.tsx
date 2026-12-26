import { POST_ERROR_MESSAGES, POST_NOUNS, displayTitle, useBulkDeletePosts, useBulkUpdatePosts } from "@/entities/post";
import { DISPLAY_ACTIONS, createResourceActionsMenu } from "@/shared/ui/resource-kit";
import { usePostSelection, type SelectedPost } from "../model/selection.store";

export const PostActionsMenu = createResourceActionsMenu<SelectedPost>({
  useSelection: usePostSelection,
  useBulkUpdate: useBulkUpdatePosts,
  useBulkDelete: useBulkDeletePosts,
  bulkActions: DISPLAY_ACTIONS,
  getLabel: displayTitle,
  nouns: POST_NOUNS,
  errorMessages: POST_ERROR_MESSAGES,
});

import {
  LABEL_ERROR_MESSAGES,
  LABEL_NOUNS,
  useBulkDeleteLabels,
  useBulkUpdateLabels,
} from "@/entities/label";
import { displayName } from "@/shared/lib/localized";
import { DISPLAY_ACTIONS, createResourceActionsMenu } from "@/shared/ui/resource-kit";
import { useLabelSelection, type SelectedLabel } from "../model/selection.store";

export const LabelActionsMenu = createResourceActionsMenu<SelectedLabel>({
  useSelection: useLabelSelection,
  useBulkUpdate: useBulkUpdateLabels,
  useBulkDelete: useBulkDeleteLabels,
  bulkActions: DISPLAY_ACTIONS,
  getLabel: displayName,
  nouns: LABEL_NOUNS,
  errorMessages: LABEL_ERROR_MESSAGES,
});

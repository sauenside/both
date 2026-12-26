import {
  ATTRIBUTE_ERROR_MESSAGES,
  ATTRIBUTE_NOUNS,
  useBulkDeleteAttributes,
  useBulkUpdateAttributes,
} from "@/entities/attribute";
import { displayName } from "@/shared/lib/localized";
import { DISPLAY_ACTIONS, createResourceActionsMenu } from "@/shared/ui/resource-kit";
import { useAttributeSelection, type SelectedAttribute } from "../model/selection.store";

export const AttributeActionsMenu = createResourceActionsMenu<SelectedAttribute>({
  useSelection: useAttributeSelection,
  useBulkUpdate: useBulkUpdateAttributes,
  useBulkDelete: useBulkDeleteAttributes,
  bulkActions: DISPLAY_ACTIONS,
  getLabel: displayName,
  nouns: ATTRIBUTE_NOUNS,
  errorMessages: ATTRIBUTE_ERROR_MESSAGES,
});

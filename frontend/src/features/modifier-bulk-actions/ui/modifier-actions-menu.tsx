import {
  MODIFIER_ERROR_MESSAGES,
  MODIFIER_NOUNS,
  useBulkDeleteModifiers,
  useBulkUpdateModifiers,
} from "@/entities/modifier";
import { displayName } from "@/shared/lib/localized";
import { createResourceActionsMenu } from "@/shared/ui/resource-kit";
import { useModifierSelection, type SelectedModifier } from "../model/selection.store";

export const ModifierActionsMenu = createResourceActionsMenu<SelectedModifier>({
  useSelection: useModifierSelection,
  useBulkUpdate: useBulkUpdateModifiers,
  useBulkDelete: useBulkDeleteModifiers,
  getLabel: displayName,
  nouns: MODIFIER_NOUNS,
  errorMessages: MODIFIER_ERROR_MESSAGES,
});

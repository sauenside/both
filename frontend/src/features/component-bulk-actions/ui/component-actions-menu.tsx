import {
  COMPONENT_ERROR_MESSAGES,
  COMPONENT_NOUNS,
  useBulkDeleteComponents,
  useBulkUpdateComponents,
} from "@/entities/component";
import { displayName } from "@/shared/lib/localized";
import { DISPLAY_ACTIONS, createResourceActionsMenu } from "@/shared/ui/resource-kit";
import { useComponentSelection, type SelectedComponent } from "../model/selection.store";

export const ComponentActionsMenu = createResourceActionsMenu<SelectedComponent>({
  useSelection: useComponentSelection,
  useBulkUpdate: useBulkUpdateComponents,
  useBulkDelete: useBulkDeleteComponents,
  bulkActions: DISPLAY_ACTIONS,
  deleteGuard: {
    isDeletable: (component) => component.modifiers.length === 0,
    rule: "сначала уберите из модификаторов",
  },
  getLabel: displayName,
  nouns: COMPONENT_NOUNS,
  errorMessages: COMPONENT_ERROR_MESSAGES,
});

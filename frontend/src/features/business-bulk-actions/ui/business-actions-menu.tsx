import {
  BUSINESS_ERROR_MESSAGES,
  BUSINESS_NOUNS,
  useBulkDeleteBusinesses,
  useBulkUpdateBusinesses,
} from "@/entities/business";
import { displayName } from "@/shared/lib/localized";
import { DISPLAY_ACTIONS, createResourceActionsMenu } from "@/shared/ui/resource-kit";
import { useBusinessSelection, type SelectedBusiness } from "../model/selection.store";

export const BusinessActionsMenu = createResourceActionsMenu<SelectedBusiness>({
  useSelection: useBusinessSelection,
  useBulkUpdate: useBulkUpdateBusinesses,
  useBulkDelete: useBulkDeleteBusinesses,
  deleteGuard: {
    isDeletable: ({ isDefault }) => !isDefault,
    rule: "филиал по умолчанию удалить нельзя",
  },
  bulkActions: DISPLAY_ACTIONS,
  getLabel: displayName,
  nouns: BUSINESS_NOUNS,
  errorMessages: BUSINESS_ERROR_MESSAGES,
});

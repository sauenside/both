import {
  VACANCY_ERROR_MESSAGES,
  VACANCY_NOUNS,
  useBulkDeleteVacancies,
  useBulkUpdateVacancies,
} from "@/entities/vacancy";
import { displayName } from "@/shared/lib/localized";
import { DISPLAY_ACTIONS, createResourceActionsMenu } from "@/shared/ui/resource-kit";
import { useVacancySelection, type SelectedVacancy } from "../model/selection.store";

export const VacancyActionsMenu = createResourceActionsMenu<SelectedVacancy>({
  useSelection: useVacancySelection,
  useBulkUpdate: useBulkUpdateVacancies,
  useBulkDelete: useBulkDeleteVacancies,
  bulkActions: DISPLAY_ACTIONS,
  getLabel: displayName,
  nouns: VACANCY_NOUNS,
  errorMessages: VACANCY_ERROR_MESSAGES,
});

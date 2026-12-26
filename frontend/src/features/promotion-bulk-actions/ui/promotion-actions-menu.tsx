import {
  PROMOTION_ERROR_MESSAGES,
  PROMOTION_NOUNS,
  useBulkDeletePromotions,
  useBulkUpdatePromotions,
} from "@/entities/promotion";
import { displayName } from "@/shared/lib/localized";
import { createResourceActionsMenu } from "@/shared/ui/resource-kit";
import { usePromotionSelection, type SelectedPromotion } from "../model/selection.store";

export const PromotionActionsMenu = createResourceActionsMenu<SelectedPromotion>({
  useSelection: usePromotionSelection,
  useBulkUpdate: useBulkUpdatePromotions,
  useBulkDelete: useBulkDeletePromotions,
  getLabel: displayName,
  nouns: PROMOTION_NOUNS,
  errorMessages: PROMOTION_ERROR_MESSAGES,
});

import { PackageCheck, PackageX } from "lucide-react";
import {
  PRODUCT_ERROR_MESSAGES,
  PRODUCT_NOUNS,
  PRODUCT_STATUS_LABEL,
  useBulkDeleteProducts,
  useBulkUpdateProducts,
} from "@/entities/product";
import { displayName } from "@/shared/lib/localized";
import { CATALOG_ACTIONS, createResourceActionsMenu, type BulkAction } from "@/shared/ui/resource-kit";
import { useProductSelection, type SelectedProduct } from "../model/selection.store";

const PRODUCT_ACTIONS: BulkAction[] = [
  ...CATALOG_ACTIONS,
  {
    label: "есть в наличии",
    doneLabel: PRODUCT_STATUS_LABEL.available,
    icon: PackageCheck,
    patch: { isActive: true },
  },
  {
    label: "нет в наличии",
    doneLabel: PRODUCT_STATUS_LABEL.unavailable,
    icon: PackageX,
    patch: { isActive: false },
  },
];

export const ProductActionsMenu = createResourceActionsMenu<SelectedProduct>({
  useSelection: useProductSelection,
  useBulkUpdate: useBulkUpdateProducts,
  useBulkDelete: useBulkDeleteProducts,
  bulkActions: PRODUCT_ACTIONS,
  getLabel: displayName,
  nouns: PRODUCT_NOUNS,
  errorMessages: PRODUCT_ERROR_MESSAGES,
});

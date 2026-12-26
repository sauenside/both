import { PROMOTION_PHASE_LABEL, periodLabel, type PromotionListItem } from "@/entities/promotion";
import { TEXT_CASE } from "@/shared/config/text-case";
import { formatText } from "@/shared/lib/formatters";
import { TextCell } from "@/shared/ui/primitives/text-cell";

// Идёт ли акция и ближайшая важная дата
export const PeriodCell = ({ promotion }: { promotion: PromotionListItem }) => (
  <TextCell hint={periodLabel(promotion)}>
    {formatText(PROMOTION_PHASE_LABEL[promotion.phase], TEXT_CASE.label)}
  </TextCell>
);

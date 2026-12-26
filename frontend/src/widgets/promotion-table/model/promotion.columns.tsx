import { discountLabel, type PromotionListItem } from "@/entities/promotion";
import { TEXT_CASE } from "@/shared/config/text-case";
import { formatText } from "@/shared/lib/formatters";
import {
  STANDARD_COLUMN_LAYOUT,
  createResourceColumnHelper,
  createStandardColumns,
  type ColumnLayout,
} from "@/shared/ui/resource-kit";
import { NameCell } from "../ui/name-cell";
import { PeriodCell } from "../ui/period-cell";

const column = createResourceColumnHelper<PromotionListItem>();
const standard = createStandardColumns<PromotionListItem>();

// Колонку выбора фабрика таблицы добавляет сама
export const PROMOTION_COLUMNS_TEMPLATE = "minmax(200px, 1fr) 120px 190px 130px 85px 110px";

export const PROMOTION_TABLE_MIN_WIDTH = 895;

// Телефон: только название и статус, таблица помещается без прокрутки
export const PROMOTION_MOBILE_COLUMNS_TEMPLATE = "minmax(0px, 1fr) auto";

export const PROMOTION_MOBILE_MIN_WIDTH = 0;

export const PROMOTION_COLUMN_LAYOUT: Record<string, ColumnLayout> = {
  ...STANDARD_COLUMN_LAYOUT,
  discount: { desktopOnly: true },
  period: { desktopOnly: true },
};

export const PROMOTION_COLUMNS = [
  column.display({ id: "name", header: "название", cell: ({ row }) => <NameCell promotion={row.original} /> }),
  column.display({
    id: "discount",
    header: "скидка",
    cell: ({ row }) => formatText(discountLabel(row.original), TEXT_CASE.label),
  }),
  column.display({ id: "period", header: "срок", cell: ({ row }) => <PeriodCell promotion={row.original} /> }),
  standard.status((promotion) => ({ item: promotion })),
  standard.position((promotion) => promotion.position),
  standard.date("updatedAt", (promotion) => promotion.updatedAt),
];

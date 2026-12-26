import { LabelBadge, type Label } from "@/entities/label";
import { DisplayStatus } from "@/shared/ui/primitives/visibility-status";
import {
  STANDARD_COLUMN_LAYOUT,
  createResourceColumnHelper,
  createStandardColumns,
  type ColumnLayout,
} from "@/shared/ui/resource-kit";

const column = createResourceColumnHelper<Label>();
const standard = createStandardColumns<Label>();

// Колонку выбора фабрика таблицы добавляет сама
export const LABEL_COLUMNS_TEMPLATE = "minmax(200px, 1fr) 100px 85px 110px";

export const LABEL_TABLE_MIN_WIDTH = 570;

// Телефон: только метка и статус, таблица помещается без прокрутки
export const LABEL_MOBILE_COLUMNS_TEMPLATE = "minmax(0px, 1fr) auto";

export const LABEL_MOBILE_MIN_WIDTH = 0;

export const LABEL_COLUMN_LAYOUT: Record<string, ColumnLayout> = STANDARD_COLUMN_LAYOUT;

export const LABEL_COLUMNS = [
  column.display({ id: "name", header: "название", cell: ({ row }) => <LabelBadge label={row.original} /> }),
  column.display({
    id: "status",
    header: "статус",
    cell: ({ row }) => <DisplayStatus isEnabled={row.original.isEnabled} />,
  }),
  standard.position((label) => label.position),
  standard.date("updatedAt", (label) => label.updatedAt),
];

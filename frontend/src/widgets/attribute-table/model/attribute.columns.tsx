import { ATTRIBUTE_TYPE_LABEL, type AttributeListItem } from "@/entities/attribute";
import { TEXT_CASE } from "@/shared/config/text-case";
import { formatText } from "@/shared/lib/formatters";
import { usageLabel } from "@/shared/lib/localized";
import { DisplayStatus } from "@/shared/ui/primitives/visibility-status";
import {
  STANDARD_COLUMN_LAYOUT,
  createResourceColumnHelper,
  createStandardColumns,
  type ColumnLayout,
} from "@/shared/ui/resource-kit";
import { NameCell } from "../ui/name-cell";
import { ValuesCell } from "../ui/values-cell";

const column = createResourceColumnHelper<AttributeListItem>();
const standard = createStandardColumns<AttributeListItem>();

// Колонку выбора фабрика таблицы добавляет сама
export const ATTRIBUTE_COLUMNS_TEMPLATE = "minmax(170px, 1fr) 115px 190px 160px 70px 100px 85px";

export const ATTRIBUTE_TABLE_MIN_WIDTH = 940;

// Телефон: только название и статус, таблица помещается без прокрутки
export const ATTRIBUTE_MOBILE_COLUMNS_TEMPLATE = "minmax(0px, 1fr) auto";

export const ATTRIBUTE_MOBILE_MIN_WIDTH = 0;

export const ATTRIBUTE_COLUMN_LAYOUT: Record<string, ColumnLayout> = {
  ...STANDARD_COLUMN_LAYOUT,
  type: { desktopOnly: true },
  values: { desktopOnly: true },
  categories: { desktopOnly: true },
  filterable: { muted: true, desktopOnly: true },
};

export const ATTRIBUTE_COLUMNS = [
  column.display({ id: "name", header: "название", cell: ({ row }) => <NameCell attribute={row.original} /> }),
  column.display({
    id: "type",
    header: "тип",
    cell: ({ row }) => formatText(ATTRIBUTE_TYPE_LABEL[row.original.type], TEXT_CASE.label),
  }),
  column.display({ id: "values", header: "значения", cell: ({ row }) => <ValuesCell attribute={row.original} /> }),
  column.display({ id: "categories", header: "категории", cell: ({ row }) => usageLabel(row.original.categories) }),
  column.display({
    id: "filterable",
    header: "фильтр",
    cell: ({ row }) => formatText(row.original.isFilterable ? "да" : "нет", TEXT_CASE.label),
  }),
  column.display({
    id: "status",
    header: "статус",
    cell: ({ row }) => <DisplayStatus isEnabled={row.original.isEnabled} />,
  }),
  standard.position((attribute) => attribute.position),
];

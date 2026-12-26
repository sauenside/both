import { selectionLabel, type ModifierListItem } from "@/entities/modifier";
import { TEXT_CASE } from "@/shared/config/text-case";
import { formatText } from "@/shared/lib/formatters";
import {
  STANDARD_COLUMN_LAYOUT,
  createResourceColumnHelper,
  createStandardColumns,
  type ColumnLayout,
} from "@/shared/ui/resource-kit";
import { NameCell } from "../ui/name-cell";

const column = createResourceColumnHelper<ModifierListItem>();
const standard = createStandardColumns<ModifierListItem>();

// Колонку выбора фабрика таблицы добавляет сама
export const MODIFIER_COLUMNS_TEMPLATE = "minmax(200px, 1fr) 210px 90px 130px 85px 110px";

export const MODIFIER_TABLE_MIN_WIDTH = 885;

// Телефон: только название и статус, таблица помещается без прокрутки
export const MODIFIER_MOBILE_COLUMNS_TEMPLATE = "minmax(0px, 1fr) auto";

export const MODIFIER_MOBILE_MIN_WIDTH = 0;

export const MODIFIER_COLUMN_LAYOUT: Record<string, ColumnLayout> = {
  ...STANDARD_COLUMN_LAYOUT,
  selection: { desktopOnly: true },
  options: { align: "end", desktopOnly: true },
};

export const MODIFIER_COLUMNS = [
  column.display({ id: "name", header: "название", cell: ({ row }) => <NameCell modifier={row.original} /> }),
  column.display({
    id: "selection",
    header: "выбор",
    cell: ({ row }) => formatText(selectionLabel(row.original), TEXT_CASE.label),
  }),
  column.display({ id: "options", header: "варианты", cell: ({ row }) => row.original.optionsCount }),
  standard.status((modifier) => ({ item: modifier })),
  standard.position((modifier) => modifier.position),
  standard.date("updatedAt", (modifier) => modifier.updatedAt),
];

import type { Component } from "@/entities/component";
import { TEXT_CASE } from "@/shared/config/text-case";
import { formatText } from "@/shared/lib/formatters";
import { DisplayStatus } from "@/shared/ui/primitives/visibility-status";
import {
  STANDARD_COLUMN_LAYOUT,
  createResourceColumnHelper,
  createStandardColumns,
  type ColumnLayout,
} from "@/shared/ui/resource-kit";
import { NameCell } from "../ui/name-cell";

const column = createResourceColumnHelper<Component>();
const standard = createStandardColumns<Component>();

// Колонку выбора фабрика таблицы добавляет сама
export const COMPONENT_COLUMNS_TEMPLATE = "minmax(200px, 1fr) 100px 130px 100px 85px";

export const COMPONENT_TABLE_MIN_WIDTH = 690;

// Телефон: только название и статус, таблица помещается без прокрутки
export const COMPONENT_MOBILE_COLUMNS_TEMPLATE = "minmax(0px, 1fr) auto";

export const COMPONENT_MOBILE_MIN_WIDTH = 0;

export const COMPONENT_COLUMN_LAYOUT: Record<string, ColumnLayout> = {
  ...STANDARD_COLUMN_LAYOUT,
  allergen: { desktopOnly: true },
  modifiers: { align: "end", desktopOnly: true },
};

export const COMPONENT_COLUMNS = [
  column.display({ id: "name", header: "название", cell: ({ row }) => <NameCell component={row.original} /> }),
  column.display({
    id: "allergen",
    header: "аллерген",
    cell: ({ row }) => formatText(row.original.isAllergen ? "да" : "нет", TEXT_CASE.label),
  }),
  // Только число, сами модификаторы перечислены на странице компонента
  column.display({ id: "modifiers", header: "модификаторы", cell: ({ row }) => row.original.modifiers.length }),
  column.display({
    id: "status",
    header: "статус",
    cell: ({ row }) => <DisplayStatus isEnabled={row.original.isEnabled} />,
  }),
  standard.position((component) => component.position),
];

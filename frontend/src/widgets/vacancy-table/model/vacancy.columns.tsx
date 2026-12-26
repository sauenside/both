import type { Vacancy } from "@/entities/vacancy";
import { TextCell } from "@/shared/ui/primitives/text-cell";
import { DisplayStatus } from "@/shared/ui/primitives/visibility-status";
import {
  STANDARD_COLUMN_LAYOUT,
  createResourceColumnHelper,
  createStandardColumns,
  type ColumnLayout,
} from "@/shared/ui/resource-kit";
import { NameCell } from "../ui/name-cell";
import { SalaryCell } from "../ui/salary-cell";

const column = createResourceColumnHelper<Vacancy>();
const standard = createStandardColumns<Vacancy>();

// Колонку выбора фабрика таблицы добавляет сама
export const VACANCY_COLUMNS_TEMPLATE = "minmax(200px, 1fr) 220px 190px 100px 85px 110px";

export const VACANCY_TABLE_MIN_WIDTH = 980;

// Телефон: только название и статус, таблица помещается без прокрутки
export const VACANCY_MOBILE_COLUMNS_TEMPLATE = "minmax(0px, 1fr) auto";

export const VACANCY_MOBILE_MIN_WIDTH = 0;

export const VACANCY_COLUMN_LAYOUT: Record<string, ColumnLayout> = {
  ...STANDARD_COLUMN_LAYOUT,
  salary: { desktopOnly: true },
  phone: { desktopOnly: true },
};

export const VACANCY_COLUMNS = [
  column.display({ id: "name", header: "название", cell: ({ row }) => <NameCell vacancy={row.original} /> }),
  column.display({ id: "salary", header: "зарплата", cell: ({ row }) => <SalaryCell vacancy={row.original} /> }),
  column.display({
    id: "phone",
    header: "телефон",
    cell: ({ row }) => <TextCell hint={row.original.contactName}>{row.original.phone}</TextCell>,
  }),
  column.display({
    id: "status",
    header: "статус",
    cell: ({ row }) => <DisplayStatus isEnabled={row.original.isEnabled} />,
  }),
  standard.position((vacancy) => vacancy.position),
  standard.date("updatedAt", (vacancy) => vacancy.updatedAt),
];

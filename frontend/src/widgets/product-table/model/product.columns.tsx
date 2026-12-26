import { categoryPathLabel, isCategoryVisible } from "@/entities/category";
import {
  PRODUCT_HIDDEN_BY_CATEGORY_NOTE,
  PRODUCT_STATUS_LABEL,
  ProductPrice,
  type ProductListItem,
} from "@/entities/product";
import {
  STANDARD_COLUMN_LAYOUT,
  createResourceColumnHelper,
  createStandardColumns,
  type ColumnLayout,
} from "@/shared/ui/resource-kit";
import { NameCell } from "../ui/name-cell";

const column = createResourceColumnHelper<ProductListItem>();
const standard = createStandardColumns<ProductListItem>();

// Колонку выбора фабрика таблицы добавляет сама
export const PRODUCT_COLUMNS_TEMPLATE = "minmax(200px, 1fr) 190px 160px 150px 85px 110px";

export const PRODUCT_TABLE_MIN_WIDTH = 955;

// Телефон: только название и статус, таблица помещается без прокрутки
export const PRODUCT_MOBILE_COLUMNS_TEMPLATE = "minmax(0px, 1fr) auto";

export const PRODUCT_MOBILE_MIN_WIDTH = 0;

export const PRODUCT_COLUMN_LAYOUT: Record<string, ColumnLayout> = {
  ...STANDARD_COLUMN_LAYOUT,
  category: { desktopOnly: true },
  price: { desktopOnly: true },
};

export const PRODUCT_COLUMNS = [
  column.display({ id: "name", header: "название", cell: ({ row }) => <NameCell product={row.original} /> }),
  column.display({ id: "category", header: "категория", cell: ({ row }) => categoryPathLabel(row.original.category) }),
  column.display({
    id: "price",
    header: "цена",
    cell: ({ row }) => <ProductPrice product={row.original} />,
  }),
  standard.status((product) => ({ item: product, parent: { isEnabled: isCategoryVisible(product.category) } }), {
    labels: PRODUCT_STATUS_LABEL,
    hiddenByParentNote: PRODUCT_HIDDEN_BY_CATEGORY_NOTE,
  }),
  standard.position((product) => product.position),
  standard.date("updatedAt", (product) => product.updatedAt),
];

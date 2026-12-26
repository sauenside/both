import { plural } from "@/shared/lib/formatters";

export const valuesCountLabel = (count: number) =>
  `${count} ${plural(count, ["значение", "значения", "значений"])}`;

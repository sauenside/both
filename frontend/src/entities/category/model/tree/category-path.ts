import { displayName } from "@/shared/lib/localized";
import type { CategoryPath } from "../schemas";

// «Напитки › Кофе»: одинаковые подкатегории разных категорий не спутать
export const categoryPathLabel = ({ parent, ...category }: CategoryPath) =>
  (parent ? [parent, category] : [category]).map((item) => displayName(item)).join(" › ");

// Покупатели не видят категорию, если скрыта она сама или её родитель
export const isCategoryVisible = ({ isEnabled, parent }: CategoryPath) => isEnabled && (parent?.isEnabled ?? true);

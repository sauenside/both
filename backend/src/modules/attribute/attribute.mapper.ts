import type { Attribute, AttributeValue } from "@/shared/database";
import { pickLocalizedOrAny, type Locale } from "@/shared/i18n";

type VisibleValue = Pick<AttributeValue, "id" | "nameKk" | "nameRu" | "nameEn" | "color">;

// Строка списка: первые значения и их общее число
export const toAttributeListItem = <T extends { _count: { values: number } }>({ _count, ...attribute }: T) => ({
  ...attribute,
  valuesCount: _count.values,
});

export const toClientAttribute = (attribute: Attribute & { values: VisibleValue[] }, locale: Locale) => ({
  id: attribute.id,
  name: pickLocalizedOrAny(attribute, "name", locale),
  type: attribute.type,
  unit: pickLocalizedOrAny(attribute, "unit", locale) || null,
  isFilterable: attribute.isFilterable,
  // Названия значений обязательны только на языке по умолчанию
  values: attribute.values.map((value) => ({
    id: value.id,
    name: pickLocalizedOrAny(value, "name", locale),
    color: value.color,
  })),
});

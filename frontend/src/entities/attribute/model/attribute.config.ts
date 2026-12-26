import type { ApiErrorMessages } from "@/shared/api/schemas";
import type { AttributeType } from "./schemas";

type Forms = [one: string, few: string, many: string];

// Склонения для plural(): «1 атрибут», «2 атрибута», «5 атрибутов»
const NOUNS: Forms = ["атрибут", "атрибута", "атрибутов"];

export const ATTRIBUTE_NOUNS = { nominative: NOUNS, accusative: NOUNS };

export const ATTRIBUTE_TYPE_LABEL: Record<AttributeType, string> = {
  LIST: "список",
  COLOR: "цвет",
  NUMBER: "число",
  BOOLEAN: "да или нет",
};

export const VALUE_IN_USE_MESSAGE = "нельзя удалить значение: оно есть у товара, сначала уберите его оттуда";

export const ATTRIBUTE_ERROR_MESSAGES: ApiErrorMessages = {
  ATTRIBUTE_NOT_FOUND: "атрибут не найден, возможно, его уже удалили",
  ATTRIBUTE_IN_USE: "нельзя удалить: атрибут есть у товара, сначала уберите его оттуда",
  ATTRIBUTE_VALUE_IN_USE: VALUE_IN_USE_MESSAGE,
};

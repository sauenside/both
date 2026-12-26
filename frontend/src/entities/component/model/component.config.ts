import type { ApiErrorMessages } from "@/shared/api/schemas";

type Forms = [one: string, few: string, many: string];

// Склонения для plural(): «1 компонент», «2 компонента», «5 компонентов»
const NOUNS: Forms = ["компонент", "компонента", "компонентов"];

export const COMPONENT_NOUNS = { nominative: NOUNS, accusative: NOUNS };

export const COMPONENT_ERROR_MESSAGES: ApiErrorMessages = {
  COMPONENT_NOT_FOUND: "компонент не найден, возможно, его уже удалили",
  COMPONENT_IN_USE: "нельзя удалить: компонент есть в модификаторе или товаре, сначала уберите его оттуда",
};

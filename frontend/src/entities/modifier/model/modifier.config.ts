import type { ApiErrorMessages } from "@/shared/api/schemas";

type Forms = [one: string, few: string, many: string];

// Склонения для plural(): «1 модификатор», «2 модификатора», «5 модификаторов»
const NOUNS: Forms = ["модификатор", "модификатора", "модификаторов"];

export const MODIFIER_NOUNS = { nominative: NOUNS, accusative: NOUNS };

export const TOO_MANY_DEFAULTS_MESSAGE = "по умолчанию отмечено больше вариантов, чем можно выбрать";

export const REPEATED_OPTION_NAME_MESSAGE = "названия вариантов должны отличаться";

export const OPTION_COMPONENT_NOT_FOUND_MESSAGE = "выбранный компонент не найден, возможно, его уже удалили";

export const MODIFIER_ERROR_MESSAGES: ApiErrorMessages = {
  MODIFIER_NOT_FOUND: "модификатор не найден, возможно, его уже удалили",
  MODIFIER_IN_USE: "нельзя удалить: модификатор есть у товара, сначала уберите его оттуда",
  MODIFIER_TOO_MANY_DEFAULTS: TOO_MANY_DEFAULTS_MESSAGE,
  MODIFIER_REPEATED_OPTION_NAME: REPEATED_OPTION_NAME_MESSAGE,
  MODIFIER_COMPONENT_NOT_FOUND: OPTION_COMPONENT_NOT_FOUND_MESSAGE,
};

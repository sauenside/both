// Модель
export type { Modifier, ModifierChoice, ModifierInput, ModifierListItem, ModifierOption } from "./model/schemas";
export {
  MODIFIER_ERROR_MESSAGES,
  MODIFIER_NOUNS,
  OPTION_COMPONENT_NOT_FOUND_MESSAGE,
  REPEATED_OPTION_NAME_MESSAGE,
  TOO_MANY_DEFAULTS_MESSAGE,
} from "./model/modifier.config";
export { selectionLabel } from "./model/selection-label";

// API
export * from "./api";

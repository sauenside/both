// Модель
export {
  attributeTypeSchema,
  type Attribute,
  type AttributeInput,
  type AttributeListItem,
  type AttributeOption,
  type AttributeType,
  type AttributeValue,
} from "./model/schemas";
export {
  ATTRIBUTE_ERROR_MESSAGES,
  ATTRIBUTE_NOUNS,
  ATTRIBUTE_TYPE_LABEL,
  VALUE_IN_USE_MESSAGE,
} from "./model/attribute.config";
export { hasValues } from "./model/has-values";
export { valuesCountLabel } from "./model/values-count-label";

// API
export * from "./api";

// UI
export { AttributeValuePicker } from "./ui/attribute-value-picker";

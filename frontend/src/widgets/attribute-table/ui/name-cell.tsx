import type { AttributeListItem } from "@/entities/attribute";
import { displayName } from "@/shared/lib/localized";
import { TextCell } from "@/shared/ui/primitives/text-cell";

// Заметка для себя отличает одинаковые названия
export const NameCell = ({ attribute }: { attribute: AttributeListItem }) => (
  <TextCell strong hint={attribute.note}>
    {displayName(attribute)}
  </TextCell>
);

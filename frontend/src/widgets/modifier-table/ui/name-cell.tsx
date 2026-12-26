import type { ModifierListItem } from "@/entities/modifier";
import { displayName } from "@/shared/lib/localized";
import { TextCell } from "@/shared/ui/primitives/text-cell";

// Заметка для себя отличает одинаковые названия
export const NameCell = ({ modifier }: { modifier: ModifierListItem }) => (
  <TextCell strong hint={modifier.note}>
    {displayName(modifier)}
  </TextCell>
);

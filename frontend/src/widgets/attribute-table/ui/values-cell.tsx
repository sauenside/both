import { hasValues, valuesCountLabel, type AttributeListItem } from "@/entities/attribute";
import { displayName, pickLocalized } from "@/shared/lib/localized";
import { ColorDot, ColorDots } from "@/shared/ui/primitives/color-dot";
import { TextCell } from "@/shared/ui/primitives/text-cell";

const NAMES_SHOWN = 3;

// Сколько значений и первые из них; у числа вместо значений единица, у «да или нет» пусто
export const ValuesCell = ({ attribute }: { attribute: AttributeListItem }) => {
  const { type, values, valuesCount } = attribute;

  // Единица пишется как есть: «кг», а не «Кг»
  if (!hasValues(type)) return pickLocalized(attribute, "unit");

  if (type === "COLOR") {
    return (
      <TextCell
        extra={
          <ColorDots>
            {values.map((value) => value.color && <ColorDot key={value.id} color={value.color} />)}
          </ColorDots>
        }
      >
        {valuesCountLabel(valuesCount)}
      </TextCell>
    );
  }

  const names = values.slice(0, NAMES_SHOWN).map((value) => displayName(value)).join(", ");
  return <TextCell hint={valuesCount > NAMES_SHOWN ? `${names}…` : names}>{valuesCountLabel(valuesCount)}</TextCell>;
};

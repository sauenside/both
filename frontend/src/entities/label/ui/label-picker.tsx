import { toggleInOrder } from "@/shared/lib/collections";
import { displayName, searchText } from "@/shared/lib/localized";
import { Dropdown, MenuItem, MenuOptions } from "@/shared/ui/overlays/dropdown";
import { useLabelOptions } from "../api/label.queries";
import { LabelBadge } from "./label-badge";

type LabelPickerProps = {
  // id выбранных меток, в порядке раздела меток
  value: string[];
  onChange: (labelIds: string[]) => void;
  // Сколько меток можно выбрать
  max: number;
  invalid?: boolean;
};

// Выбор нескольких меток, необязательный. Меню не закрывается: можно отметить сразу несколько
export const LabelPicker = ({ value, onChange, max, invalid }: LabelPickerProps) => {
  const { data: options = [] } = useLabelOptions();
  const allIds = options.map(({ id }) => id);
  const selected = options.filter(({ id }) => value.includes(id));

  return (
    <Dropdown
      label={selected.map((label) => displayName(label)).join(", ") || "без меток"}
      variant="block"
      invalid={invalid}
    >
      {() => (
        <MenuOptions
          options={options}
          getText={searchText}
          placeholder="найти метку"
          emptyText="меток пока нет, создайте их в разделе «Метки»"
        >
          {(label) => {
            const isSelected = value.includes(label.id);

            return (
              <MenuItem
                key={label.id}
                checked={isSelected}
                hint={label.isEnabled ? undefined : "скрыта"}
                disabled={!isSelected && value.length >= max}
                onClick={() => onChange(toggleInOrder(allIds, value, label.id))}
              >
                <LabelBadge label={label} />
              </MenuItem>
            );
          }}
        </MenuOptions>
      )}
    </Dropdown>
  );
};

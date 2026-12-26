import { Dropdown, MenuItem, MenuOptions } from "@/shared/ui/overlays/dropdown";
import { useCategoryOptions } from "../../api/category.queries";
import { categoryPathLabel, isCategoryVisible } from "../../model/tree";

type CategoryPickerProps = {
  // Пустая строка — ещё не выбрана
  value: string;
  onChange: (categoryId: string) => void;
  invalid?: boolean;
};

// Выбор одной категории или подкатегории, обязательный
export const CategoryPicker = ({ value, onChange, invalid }: CategoryPickerProps) => {
  const { data: options = [] } = useCategoryOptions();
  const selected = options.find((option) => option.id === value);

  return (
    <Dropdown
      label={selected ? categoryPathLabel(selected) : "выберите категорию"}
      icon={selected?.emoji}
      variant="block"
      invalid={invalid}
    >
      {(close) => (
        <MenuOptions
          options={options}
          getText={categoryPathLabel}
          placeholder="найти категорию"
          emptyText="категорий пока нет, сначала создайте хотя бы одну"
        >
          {(option) => (
            <MenuItem
              key={option.id}
              checked={option.id === value}
              hint={isCategoryVisible(option) ? undefined : "скрыта"}
              onClick={() => {
                onChange(option.id);
                close();
              }}
            >
              {option.emoji}
              {categoryPathLabel(option)}
            </MenuItem>
          )}
        </MenuOptions>
      )}
    </Dropdown>
  );
};

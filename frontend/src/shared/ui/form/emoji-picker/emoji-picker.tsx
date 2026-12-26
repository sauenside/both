import clsx from "clsx";
import { Input } from "../../controls/input";
import { Field } from "../field";
import "./emoji-picker.css";

type EmojiPickerProps = {
  id: string;
  value: string;
  onChange: (emoji: string) => void;
  // Готовые эмодзи, подходящие сущности
  presets: readonly string[];
  invalid: boolean;
  // Можно оставить пустым: второе нажатие снимает выбор
  optional?: boolean;
};

// Готовые эмодзи сеткой и поле для своего
export const EmojiPicker = ({ id, value, onChange, presets, invalid, optional }: EmojiPickerProps) => (
  <div className="emoji-picker">
    <div className="emoji-grid">
      {presets.map((emoji) => (
        <button
          key={emoji}
          type="button"
          className={clsx("emoji-option", value === emoji && "is-active")}
          onClick={() => onChange(optional && value === emoji ? "" : emoji)}
        >
          {emoji}
        </button>
      ))}
    </div>
    <Field label="свой эмодзи" htmlFor={id} inline>
      <Input
        id={id}
        className="emoji-input"
        value={value}
        maxLength={4}
        invalid={invalid}
        onChange={(event) => onChange(event.target.value)}
      />
    </Field>
  </div>
);

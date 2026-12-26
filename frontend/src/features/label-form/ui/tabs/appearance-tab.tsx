import { useStore } from "@tanstack/react-form";
import { LabelBadge } from "@/entities/label";
import { ColorInput } from "@/shared/ui/controls/color-input";
import { EmojiPicker } from "@/shared/ui/form/emoji-picker";
import { Field } from "@/shared/ui/form/field";
import type { LabelForm } from "../../model/use-label-form";

const EMOJI_PRESETS = ["🆕", "🔥", "⭐", "👑", "💎", "❤️", "⚡", "⏰", "🎁", "🏆", "🌶️", "🌱", "🥦", "❄️", "♻️", "👍"];

// Цвет и эмодзи метки, сверху сразу видно, что получится
export const AppearanceTab = ({ form }: { form: LabelForm }) => {
  const values = useStore(form.store, (state) => state.values);

  return (
    <>
      <Field label="как увидит покупатель" inline>
        <LabelBadge label={values} />
      </Field>

      <form.Field name="color">
        {(field) => (
          <Field label="цвет фона" inline>
            <ColorInput value={field.state.value} onChange={(color) => field.handleChange(color)} />
          </Field>
        )}
      </form.Field>

      <form.Field name="emoji">
        {(field) => (
          <Field label="эмодзи" hint="можно не выбирать, повторное нажатие убирает эмодзи">
            <EmojiPicker
              id="label-emoji"
              value={field.state.value}
              onChange={(emoji) => field.handleChange(emoji)}
              presets={EMOJI_PRESETS}
              invalid={field.state.meta.errors.length > 0}
              optional
            />
          </Field>
        )}
      </form.Field>
    </>
  );
};

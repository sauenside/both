import type { ReactNode } from "react";
import type { AnyForm } from "@/shared/lib/form";
import { Segmented } from "@/shared/ui/controls/segmented";
import { EmojiPicker } from "@/shared/ui/form/emoji-picker";
import { Hint } from "@/shared/ui/primitives/hint";
import type { MediaType } from "../../model/schemas";

type AppearanceSwitchProps = {
  // Форма с полями mediaType и emoji
  form: AnyForm;
  idPrefix: string;
  // Готовые эмодзи, подходящие сущности
  emojiPresets: readonly string[];
  pictureLabel: string;
  // Поле с картинкой или галереей
  children: ReactNode;
};

// Чем оформлена запись: ничем, эмодзи или картинкой
export const AppearanceSwitch = ({ form, idPrefix, emojiPresets, pictureLabel, children }: AppearanceSwitchProps) => {
  const mediaTypes: { value: MediaType; label: string }[] = [
    { value: "NONE", label: "нет" },
    { value: "EMOJI", label: "эмодзи" },
    { value: "PICTURE", label: pictureLabel },
  ];

  return (
    <form.Field name="mediaType">
      {(type) => (
        <>
          <Segmented options={mediaTypes} value={type.state.value} onChange={(value) => type.handleChange(value)} />

          {type.state.value === "NONE" && <Hint>покупатели увидят только название, без значка</Hint>}

          {type.state.value === "EMOJI" && (
            <form.Field name="emoji">
              {(field) => (
                <EmojiPicker
                  id={`${idPrefix}-emoji`}
                  value={field.state.value}
                  onChange={(emoji) => field.handleChange(emoji)}
                  presets={emojiPresets}
                  invalid={field.state.meta.errors.length > 0}
                />
              )}
            </form.Field>
          )}

          {type.state.value === "PICTURE" && children}
        </>
      )}
    </form.Field>
  );
};

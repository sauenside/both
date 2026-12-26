import type { AnyForm } from "@/shared/lib/form";
import type { MediaPickerRender } from "../../model/media-picker.types";
import { AppearanceSwitch } from "../appearance-switch";

type AppearanceFieldsProps = {
  // Форма с полями mediaType, emoji и picture
  form: AnyForm;
  idPrefix: string;
  // Готовые эмодзи, подходящие сущности
  emojiPresets: readonly string[];
  renderMediaPicker: MediaPickerRender;
};

// Оформление записи с одной картинкой
export const AppearanceFields = ({ form, idPrefix, emojiPresets, renderMediaPicker }: AppearanceFieldsProps) => (
  <AppearanceSwitch form={form} idPrefix={idPrefix} emojiPresets={emojiPresets} pictureLabel="картинка">
    <form.Field name="picture">
      {(field) =>
        renderMediaPicker({
          id: `${idPrefix}-picture`,
          value: field.state.value,
          onChange: (media) => field.handleChange(media),
          invalid: field.state.meta.errors.length > 0,
        })
      }
    </form.Field>
  </AppearanceSwitch>
);

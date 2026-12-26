import { AppearanceSwitch, type MediaGalleryRender } from "@/entities/media";
import type { ProductForm } from "../../model/use-product-form";

const EMOJI_PRESETS = ["☕", "🍵", "🥤", "💧", "🍩", "🥐", "🍰", "🍪", "🥪", "🍕", "🍔", "👕", "👟", "💻", "📦", "🎁"];

type AppearanceTabProps = {
  form: ProductForm;
  renderMediaGallery: MediaGalleryRender;
};

// Загруженные фото остаются у товара, даже если выбрать эмодзи или «нет»
export const AppearanceTab = ({ form, renderMediaGallery }: AppearanceTabProps) => (
  <AppearanceSwitch form={form} idPrefix="product" emojiPresets={EMOJI_PRESETS} pictureLabel="фото">
    <form.Field name="pictures">
      {(field) =>
        renderMediaGallery({
          id: "product-pictures",
          value: field.state.value,
          onChange: (update) => field.handleChange(update),
          invalid: field.state.meta.errors.length > 0,
        })
      }
    </form.Field>
  </AppearanceSwitch>
);

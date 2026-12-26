import type { MediaPickerRender } from "@/entities/media";
import { Button } from "@/shared/ui/controls/button";
import { FormActions } from "@/shared/ui/form/form-actions";
import type { PromotionForm } from "../../model/use-promotion-form";

type BannerTabProps = {
  form: PromotionForm;
  renderMediaPicker: MediaPickerRender;
};

// Картинка акции, необязательная
export const BannerTab = ({ form, renderMediaPicker }: BannerTabProps) => (
  <form.Field name="picture">
    {(field) => (
      <>
        {renderMediaPicker({
          id: "promotion-picture",
          value: field.state.value,
          onChange: (media) => field.handleChange(media),
          invalid: field.state.meta.errors.length > 0,
        })}
        {field.state.value && (
          <FormActions>
            <Button onClick={() => field.handleChange(null)}>убрать баннер</Button>
          </FormActions>
        )}
      </>
    )}
  </form.Field>
);

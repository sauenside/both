import { useStore } from "@tanstack/react-form";
import { DisplaySettings } from "@/shared/ui/form/visibility-settings";
import { useChangeToast } from "@/shared/ui/overlays/toast";
import type { ComponentForm } from "../../model/use-component-form";

const HIDDEN_ALLERGEN_MESSAGE = "покупатели не увидят этот аллерген";

// Показывать ли компонент покупателям; скрытый аллерген опасен, поэтому о нём предупреждаем
export const VisibilityTab = ({ form }: { form: ComponentForm }) => {
  const isHiddenAllergen = useStore(form.store, ({ values }) => values.isAllergen && !values.isEnabled);

  useChangeToast("component-hidden-allergen", isHiddenAllergen ? HIDDEN_ALLERGEN_MESSAGE : undefined);

  return (
    <DisplaySettings
      form={form}
      idPrefix="component"
      hint={isHiddenAllergen ? HIDDEN_ALLERGEN_MESSAGE : "если выключить, компонент исчезнет из состава товаров"}
    />
  );
};

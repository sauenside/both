import { useStore } from "@tanstack/react-form";
import { Switch } from "@/shared/ui/controls/switch";
import { SettingRow } from "@/shared/ui/form/setting-row";
import { DisplaySettings } from "@/shared/ui/form/visibility-settings";
import type { AttributeForm } from "../../model/use-attribute-form";

// Показывать ли атрибут покупателям и можно ли по нему искать товары
export const VisibilityTab = ({ form }: { form: AttributeForm }) => {
  const isEnabled = useStore(form.store, (state) => state.values.isEnabled);
  const isFilterable = useStore(form.store, (state) => state.values.isFilterable);

  return (
    <DisplaySettings
      form={form}
      idPrefix="attribute"
      hint="если выключить, атрибут исчезнет со страницы товара и из фильтра"
    >
      <SettingRow
        controlId="attribute-filterable"
        label="показывать в фильтре"
        hint="покупатель сможет искать товары по этому атрибуту"
        disabled={!isEnabled}
        control={
          <Switch
            id="attribute-filterable"
            checked={isFilterable}
            disabled={!isEnabled}
            onChange={(value) => form.setFieldValue("isFilterable", value)}
          />
        }
      />
    </DisplaySettings>
  );
};

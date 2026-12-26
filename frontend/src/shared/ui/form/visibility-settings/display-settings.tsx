import type { ReactNode } from "react";
import { useStore } from "@tanstack/react-form";
import type { AnyForm } from "@/shared/lib/form";
import { Switch } from "../../controls/switch";
import { DisplayStatus } from "../../primitives/visibility-status";
import { SettingRow } from "../setting-row";
import { VisibilityPanel } from "./visibility-panel";

type DisplaySettingsProps = {
  // Форма с полем isEnabled
  form: AnyForm;
  idPrefix: string;
  // Что будет, если выключить
  hint: string;
  // Дополнительные строки SettingRow
  children?: ReactNode;
};

// Один переключатель «показывать покупателям» — одинаково для записей без доступности
export const DisplaySettings = ({ form, idPrefix, hint, children }: DisplaySettingsProps) => {
  const isEnabled = useStore(form.store, (state) => state.values.isEnabled);

  return (
    <VisibilityPanel status={<DisplayStatus isEnabled={isEnabled} />}>
      <SettingRow
        controlId={`${idPrefix}-enabled`}
        label="показывать покупателям"
        hint={hint}
        control={
          <Switch
            id={`${idPrefix}-enabled`}
            checked={isEnabled}
            onChange={(value) => form.setFieldValue("isEnabled", value)}
          />
        }
      />
      {children}
    </VisibilityPanel>
  );
};

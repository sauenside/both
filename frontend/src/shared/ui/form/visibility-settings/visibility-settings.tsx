import { useStore } from "@tanstack/react-form";
import type { AnyForm } from "@/shared/lib/form";
import { getVisibility, type VisibilityLabels } from "@/shared/lib/visibility";
import { Switch } from "../../controls/switch";
import { VisibilityStatus } from "../../primitives/visibility-status";
import { SettingRow } from "../setting-row";
import { VisibilityPanel } from "./visibility-panel";

type VisibilitySettingsProps = {
  // Форма с полями isActive и isEnabled
  form: AnyForm;
  idPrefix: string;
  labels?: VisibilityLabels;
  // Почему покупатели не увидят запись, даже если она показана, например «скрыт через категорию»
  note?: string;
  // Подписи второго переключателя, isActive
  activeLabel?: string;
  activeHint?: string;
};

// Два переключателя видимости — одинаково для записей с двумя флагами
export const VisibilitySettings = ({
  form,
  idPrefix,
  labels,
  note,
  activeLabel = "доступна для перехода",
  activeHint = "если выключить, покупатели увидят запись серой с пометкой «Скоро», но не смогут её открыть",
}: VisibilitySettingsProps) => {
  const isActive = useStore(form.store, (state) => state.values.isActive);
  const isEnabled = useStore(form.store, (state) => state.values.isEnabled);

  return (
    <VisibilityPanel
      status={<VisibilityStatus status={getVisibility({ isActive, isEnabled })} labels={labels} note={note} />}
    >
      <SettingRow
        controlId={`${idPrefix}-enabled`}
        label="показывать в каталоге"
        hint="если выключить, запись полностью исчезнет для покупателей"
        control={
          <Switch
            id={`${idPrefix}-enabled`}
            checked={isEnabled}
            onChange={(value) => form.setFieldValue("isEnabled", value)}
          />
        }
      />
      <SettingRow
        controlId={`${idPrefix}-active`}
        label={activeLabel}
        hint={activeHint}
        disabled={!isEnabled}
        control={
          <Switch
            id={`${idPrefix}-active`}
            checked={isActive}
            disabled={!isEnabled}
            onChange={(value) => form.setFieldValue("isActive", value)}
          />
        }
      />
    </VisibilityPanel>
  );
};

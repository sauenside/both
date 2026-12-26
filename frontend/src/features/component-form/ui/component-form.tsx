"use client";

import { useMemo, useState } from "react";
import { useStore } from "@tanstack/react-form";
import {
  COMPONENT_ERROR_MESSAGES,
  ComponentMedia,
  useCreateComponent,
  useUpdateComponent,
  type Component,
} from "@/entities/component";
import type { MediaPickerRender } from "@/entities/media";
import { useEnabledLangs } from "@/entities/settings";
import { PANEL_LANG, type Lang } from "@/shared/config/langs";
import { quote } from "@/shared/lib/formatters";
import { displayName, usageLabel } from "@/shared/lib/localized";
import { useLeaveGuard } from "@/shared/ui/form/leave-guard";
import { RecordInfo } from "@/shared/ui/form/record-info";
import { TabbedForm, useTabbedForm } from "@/shared/ui/form/tabbed-form";
import { toServerFieldErrors } from "../lib/to-server-field-errors";
import { toComponentInput, toFormValues, type ComponentFormValues } from "../model/component-form.schema";
import { FIELD_LABEL, FIELD_TAB, FORM_TABS, getTabWarnings } from "../model/form-tabs.config";
import { useComponentForm } from "../model/use-component-form";
import { MainTab } from "./tabs/main-tab";
import { MediaTab } from "./tabs/media-tab";
import { VisibilityTab } from "./tabs/visibility-tab";

type ComponentFormProps = {
  // Есть — изменение, нет — создание
  component: Component | undefined;
  defaultPosition: number;
  renderMediaPicker: MediaPickerRender;
  // После сохранения: получает сохранённый компонент
  onSaved: (component: Component) => void;
  // «Отмена»: несохранённые изменения сначала подтверждаются
  onCancel: () => void;
};

// Форма компонента на странице: создание и изменение
export const ComponentForm = ({
  component,
  defaultPosition,
  renderMediaPicker,
  onSaved,
  onCancel,
}: ComponentFormProps) => {
  const createComponent = useCreateComponent();
  const updateComponent = useUpdateComponent();
  const [lang, setLang] = useState<Lang>(PANEL_LANG);
  const requiredLangs = useEnabledLangs();

  // Значения, с которыми форма открылась; после сохранения изменений — новые значения записи
  const initialValues = useMemo(() => toFormValues(component, defaultPosition), [component, defaultPosition]);
  const form = useComponentForm(initialValues, requiredLangs);
  const values = useStore(form.store, (state) => state.values);
  const name = displayName(values);
  const changed = JSON.stringify(values) !== JSON.stringify(initialValues);
  const confirmLeave = useLeaveGuard(changed);

  const controller = useTabbedForm({
    form,
    // «Информация» есть только у существующего компонента
    tabs: FORM_TABS.filter((item) => item.value !== "info" || component),
    initialTab: "main",
    warnings: getTabWarnings(values, requiredLangs),
    fieldTab: FIELD_TAB,
    fieldLabels: FIELD_LABEL,
    serverErrors: toServerFieldErrors,
    errorMessages: COMPONENT_ERROR_MESSAGES,
    savedMessage: component ? `изменения в ${quote(name)} сохранены` : `компонент ${quote(name)} создан`,
    save: (formValues: ComponentFormValues) => {
      const input = toComponentInput(formValues);
      return component
        ? updateComponent.mutateAsync({ id: component.id, input })
        : createComponent.mutateAsync(input);
    },
    onSaved,
  });

  return (
    <TabbedForm
      controller={controller}
      title={name}
      subtitle={values.isAllergen && "аллерген"}
      media={
        <ComponentMedia mediaType={values.mediaType} emoji={values.emoji || null} picture={values.picture} size="md" />
      }
      submitLabel={component ? "сохранить" : "создать"}
      onCancel={() => confirmLeave(onCancel)}
      panels={{
        main: <MainTab form={form} lang={lang} onLangChange={setLang} requiredLangs={requiredLangs} />,
        media: <MediaTab form={form} renderMediaPicker={renderMediaPicker} />,
        visibility: <VisibilityTab form={form} />,
        info: component && (
          <RecordInfo record={component} rows={[{ label: "модификаторы", value: usageLabel(component.modifiers) }]} />
        ),
      }}
    />
  );
};

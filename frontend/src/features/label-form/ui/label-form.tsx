"use client";

import { useMemo, useState } from "react";
import { useStore } from "@tanstack/react-form";
import {
  LABEL_ERROR_MESSAGES,
  useCreateLabel,
  useUpdateLabel,
  type Label,
} from "@/entities/label";
import { useEnabledLangs } from "@/entities/settings";
import { PANEL_LANG, type Lang } from "@/shared/config/langs";
import { quote } from "@/shared/lib/formatters";
import { displayName } from "@/shared/lib/localized";
import { useLeaveGuard } from "@/shared/ui/form/leave-guard";
import { RecordInfo } from "@/shared/ui/form/record-info";
import { TabbedForm, useTabbedForm } from "@/shared/ui/form/tabbed-form";
import { DisplaySettings } from "@/shared/ui/form/visibility-settings";
import { toServerFieldErrors } from "../lib/to-server-field-errors";
import { toLabelInput, toFormValues, type LabelFormValues } from "../model/label-form.schema";
import { FIELD_LABEL, FIELD_TAB, FORM_TABS, getTabWarnings } from "../model/form-tabs.config";
import { useLabelForm } from "../model/use-label-form";
import { AppearanceTab } from "./tabs/appearance-tab";
import { MainTab } from "./tabs/main-tab";

type LabelFormProps = {
  // Есть — изменение, нет — создание
  label: Label | undefined;
  defaultPosition: number;
  // После сохранения: получает сохранённую метку
  onSaved: (label: Label) => void;
  // «Отмена»: несохранённые изменения сначала подтверждаются
  onCancel: () => void;
};

// Форма метки на странице: создание и изменение
export const LabelForm = ({ label, defaultPosition, onSaved, onCancel }: LabelFormProps) => {
  const createLabel = useCreateLabel();
  const updateLabel = useUpdateLabel();
  const [lang, setLang] = useState<Lang>(PANEL_LANG);
  const requiredLangs = useEnabledLangs();

  // Значения, с которыми форма открылась; после сохранения изменений — новые значения записи
  const initialValues = useMemo(() => toFormValues(label, defaultPosition), [label, defaultPosition]);
  const form = useLabelForm(initialValues, requiredLangs);
  const values = useStore(form.store, (state) => state.values);
  const name = displayName(values);
  const changed = JSON.stringify(values) !== JSON.stringify(initialValues);
  const confirmLeave = useLeaveGuard(changed);

  const controller = useTabbedForm({
    form,
    // «Информация» есть только у существующей метки
    tabs: FORM_TABS.filter((item) => item.value !== "info" || label),
    initialTab: "main",
    warnings: getTabWarnings(values, requiredLangs),
    fieldTab: FIELD_TAB,
    fieldLabels: FIELD_LABEL,
    serverErrors: toServerFieldErrors,
    errorMessages: LABEL_ERROR_MESSAGES,
    savedMessage: label ? `изменения в ${quote(name)} сохранены` : `метка ${quote(name)} создана`,
    save: (formValues: LabelFormValues) => {
      const input = toLabelInput(formValues);
      return label
        ? updateLabel.mutateAsync({ id: label.id, input })
        : createLabel.mutateAsync(input);
    },
    onSaved,
  });

  return (
    <TabbedForm
      controller={controller}
      title={name}
      submitLabel={label ? "сохранить" : "создать"}
      onCancel={() => confirmLeave(onCancel)}
      panels={{
        main: <MainTab form={form} lang={lang} onLangChange={setLang} requiredLangs={requiredLangs} />,
        appearance: <AppearanceTab form={form} />,
        visibility: <DisplaySettings form={form} idPrefix="label" hint="если выключить, метка исчезнет со всех товаров" />,
        info: label && <RecordInfo record={label} />,
      }}
    />
  );
};

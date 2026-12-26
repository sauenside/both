"use client";

import { useMemo, useState } from "react";
import { useStore } from "@tanstack/react-form";
import {
  MODIFIER_ERROR_MESSAGES,
  selectionLabel,
  useCreateModifier,
  useUpdateModifier,
  type Modifier,
} from "@/entities/modifier";
import { useDefaultLang, useEnabledLangs } from "@/entities/settings";
import { PANEL_LANG, type Lang } from "@/shared/config/langs";
import { quote } from "@/shared/lib/formatters";
import { displayName } from "@/shared/lib/localized";
import { useLeaveGuard } from "@/shared/ui/form/leave-guard";
import { RecordInfo } from "@/shared/ui/form/record-info";
import { TabbedForm, useTabbedForm } from "@/shared/ui/form/tabbed-form";
import { VisibilitySettings } from "@/shared/ui/form/visibility-settings";
import { toServerFieldErrors } from "../lib/to-server-field-errors";
import { FIELD_LABEL, FIELD_TAB, FORM_TABS, getTabWarnings } from "../model/form-tabs.config";
import { toFormValues, toModifierInput, type ModifierFormValues } from "../model/modifier-form.schema";
import { useModifierForm } from "../model/use-modifier-form";
import { MainTab } from "./tabs/main-tab";
import { OptionsTab } from "./tabs/options-tab";
import { RulesTab } from "./tabs/rules-tab";

type ModifierFormProps = {
  // Есть — изменение, нет — создание
  modifier: Modifier | undefined;
  defaultPosition: number;
  // После сохранения: получает сохранённый модификатор
  onSaved: (modifier: Modifier) => void;
  // «Отмена»: несохранённые изменения сначала подтверждаются
  onCancel: () => void;
};

// Форма модификатора на странице: создание и изменение вместе со всеми вариантами
export const ModifierForm = ({ modifier, defaultPosition, onSaved, onCancel }: ModifierFormProps) => {
  const createModifier = useCreateModifier();
  const updateModifier = useUpdateModifier();
  const [lang, setLang] = useState<Lang>(PANEL_LANG);
  const requiredLangs = useEnabledLangs();
  const defaultLang = useDefaultLang();

  // Значения, с которыми форма открылась; после сохранения изменений — новые значения записи
  const initialValues = useMemo(() => toFormValues(modifier, defaultPosition), [modifier, defaultPosition]);
  const form = useModifierForm(initialValues, requiredLangs, defaultLang);
  const values = useStore(form.store, (state) => state.values);
  const name = displayName(values);
  const changed = JSON.stringify(values) !== JSON.stringify(initialValues);
  const confirmLeave = useLeaveGuard(changed);

  const controller = useTabbedForm({
    form,
    // «Информация» есть только у существующего модификатора
    tabs: FORM_TABS.filter((item) => item.value !== "info" || modifier),
    initialTab: "main",
    warnings: getTabWarnings(values, requiredLangs, defaultLang),
    fieldTab: FIELD_TAB,
    fieldLabels: FIELD_LABEL,
    serverErrors: toServerFieldErrors,
    errorMessages: MODIFIER_ERROR_MESSAGES,
    savedMessage: modifier ? `изменения в ${quote(name)} сохранены` : `модификатор ${quote(name)} создан`,
    save: (formValues: ModifierFormValues) => {
      const input = toModifierInput(formValues);
      return modifier
        ? updateModifier.mutateAsync({ id: modifier.id, input })
        : createModifier.mutateAsync(input);
    },
    onSaved: (saved) => {
      // Новые варианты получили id: без них следующее сохранение добавило бы их ещё раз
      form.reset(toFormValues(saved, defaultPosition));
      onSaved(saved);
    },
  });

  return (
    <TabbedForm
      controller={controller}
      title={name}
      subtitle={modifier && selectionLabel(modifier)}
      submitLabel={modifier ? "сохранить" : "создать"}
      onCancel={() => confirmLeave(onCancel)}
      panels={{
        main: <MainTab form={form} lang={lang} onLangChange={setLang} requiredLangs={requiredLangs} />,
        options: <OptionsTab form={form} lang={lang} onLangChange={setLang} defaultLang={defaultLang} />,
        rules: <RulesTab form={form} />,
        visibility: <VisibilitySettings form={form} idPrefix="modifier" />,
        info: modifier && (
          <RecordInfo record={modifier} rows={[{ label: "вариантов", value: modifier.options.length }]} />
        ),
      }}
    />
  );
};

"use client";

import { useMemo, useState } from "react";
import { useStore } from "@tanstack/react-form";
import {
  ATTRIBUTE_ERROR_MESSAGES,
  ATTRIBUTE_TYPE_LABEL,
  hasValues,
  useCreateAttribute,
  useUpdateAttribute,
  valuesCountLabel,
  type Attribute,
} from "@/entities/attribute";
import { useDefaultLang, useEnabledLangs } from "@/entities/settings";
import { PANEL_LANG, type Lang } from "@/shared/config/langs";
import { quote } from "@/shared/lib/formatters";
import { displayName, usageLabel } from "@/shared/lib/localized";
import { useLeaveGuard } from "@/shared/ui/form/leave-guard";
import { RecordInfo } from "@/shared/ui/form/record-info";
import { TabbedForm, useTabbedForm } from "@/shared/ui/form/tabbed-form";
import { toServerFieldErrors } from "../lib/to-server-field-errors";
import { toAttributeInput, toFormValues, type AttributeFormValues } from "../model/attribute-form.schema";
import { FIELD_LABEL, FIELD_TAB, FORM_TABS, getTabWarnings } from "../model/form-tabs.config";
import { useAttributeForm } from "../model/use-attribute-form";
import { MainTab } from "./tabs/main-tab";
import { ValuesTab } from "./tabs/values-tab";
import { VisibilityTab } from "./tabs/visibility-tab";

type AttributeFormProps = {
  // Есть — изменение, нет — создание
  attribute: Attribute | undefined;
  defaultPosition: number;
  // После сохранения: получает сохранённый атрибут
  onSaved: (attribute: Attribute) => void;
  // «Отмена»: несохранённые изменения сначала подтверждаются
  onCancel: () => void;
};

const subtitleOf = ({ type, values }: Attribute) =>
  hasValues(type) ? `${ATTRIBUTE_TYPE_LABEL[type]}, ${valuesCountLabel(values.length)}` : ATTRIBUTE_TYPE_LABEL[type];

// Форма атрибута на странице: создание и изменение вместе со всеми значениями
export const AttributeForm = ({ attribute, defaultPosition, onSaved, onCancel }: AttributeFormProps) => {
  const createAttribute = useCreateAttribute();
  const updateAttribute = useUpdateAttribute();
  const [lang, setLang] = useState<Lang>(PANEL_LANG);
  const requiredLangs = useEnabledLangs();
  const defaultLang = useDefaultLang();

  // Значения, с которыми форма открылась; после сохранения изменений — новые значения записи
  const initialValues = useMemo(() => toFormValues(attribute, defaultPosition), [attribute, defaultPosition]);
  const form = useAttributeForm(initialValues, requiredLangs, defaultLang);
  const values = useStore(form.store, (state) => state.values);
  const name = displayName(values);
  const changed = JSON.stringify(values) !== JSON.stringify(initialValues);
  const confirmLeave = useLeaveGuard(changed);

  const controller = useTabbedForm({
    form,
    // «Значения» есть только у списка и цвета, «Информация» — только у существующего атрибута
    tabs: FORM_TABS.filter(
      (item) => (item.value !== "values" || hasValues(values.type)) && (item.value !== "info" || attribute),
    ),
    initialTab: "main",
    warnings: getTabWarnings(values, requiredLangs, defaultLang),
    fieldTab: FIELD_TAB,
    fieldLabels: FIELD_LABEL,
    serverErrors: toServerFieldErrors,
    errorMessages: ATTRIBUTE_ERROR_MESSAGES,
    savedMessage: attribute ? `изменения в ${quote(name)} сохранены` : `атрибут ${quote(name)} создан`,
    save: (formValues: AttributeFormValues) => {
      const input = toAttributeInput(formValues, defaultLang);
      return attribute
        ? updateAttribute.mutateAsync({ id: attribute.id, input })
        : createAttribute.mutateAsync({ ...input, type: formValues.type });
    },
    onSaved: (saved) => {
      // Новые значения получили id: без них следующее сохранение добавило бы их ещё раз
      form.reset(toFormValues(saved, defaultPosition));
      onSaved(saved);
    },
  });

  return (
    <TabbedForm
      controller={controller}
      title={name}
      subtitle={attribute && subtitleOf(attribute)}
      submitLabel={attribute ? "сохранить" : "создать"}
      onCancel={() => confirmLeave(onCancel)}
      panels={{
        main: (
          <MainTab form={form} lang={lang} onLangChange={setLang} requiredLangs={requiredLangs} isTypeLocked={!!attribute} />
        ),
        values: <ValuesTab form={form} lang={lang} onLangChange={setLang} defaultLang={defaultLang} />,
        visibility: <VisibilityTab form={form} />,
        info: attribute && (
          <RecordInfo record={attribute} rows={[{ label: "категории", value: usageLabel(attribute.categories) }]} />
        ),
      }}
    />
  );
};

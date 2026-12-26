"use client";

import { useMemo, useState } from "react";
import { useStore } from "@tanstack/react-form";
import { BUSINESS_ERROR_MESSAGES, useCreateBusiness, useUpdateBusiness, type Business } from "@/entities/business";
import { MediaThumb, type MediaPickerRender } from "@/entities/media";
import { useEnabledLangs } from "@/entities/settings";
import { PANEL_LANG, type Lang } from "@/shared/config/langs";
import { quote } from "@/shared/lib/formatters";
import { displayName, pickLocalized } from "@/shared/lib/localized";
import { useLeaveGuard } from "@/shared/ui/form/leave-guard";
import { RecordInfo } from "@/shared/ui/form/record-info";
import { TabbedForm, useTabbedForm } from "@/shared/ui/form/tabbed-form";
import { toServerFieldErrors } from "../lib/to-server-field-errors";
import { toBusinessInput, toFormValues, type BusinessFormValues } from "../model/business-form.schema";
import { FIELD_LABEL, FIELD_TAB, FORM_TABS, getTabWarnings } from "../model/form-tabs.config";
import { useBusinessForm } from "../model/use-business-form";
import { AppearanceTab } from "./tabs/appearance-tab";
import { ContactsTab } from "./tabs/contacts-tab";
import { LinksTab } from "./tabs/links-tab";
import { MainTab } from "./tabs/main-tab";
import { ScheduleTab } from "./tabs/schedule-tab";
import { ServiceTab } from "./tabs/service-tab";
import { VisibilityTab } from "./tabs/visibility-tab";

type BusinessFormProps = {
  // Есть — изменение, нет — создание
  business: Business | undefined;
  // Сколько филиалов уже есть
  savedCount: number;
  renderLogoPicker: MediaPickerRender;
  renderCoverPicker: MediaPickerRender;
  // После сохранения: получает сохранённый филиал
  onSaved: (business: Business) => void;
  // «Отмена»: несохранённые изменения сначала подтверждаются
  onCancel: () => void;
};

// Форма филиала на странице: создание и изменение
export const BusinessForm = ({
  business,
  savedCount,
  renderLogoPicker,
  renderCoverPicker,
  onSaved,
  onCancel,
}: BusinessFormProps) => {
  const createBusiness = useCreateBusiness();
  const updateBusiness = useUpdateBusiness();
  const [lang, setLang] = useState<Lang>(PANEL_LANG);
  const requiredLangs = useEnabledLangs();

  const defaults = useMemo(() => ({ position: savedCount + 1, isDefault: savedCount === 0 }), [savedCount]);
  // Значения, с которыми форма открылась; после сохранения изменений — новые значения записи
  const initialValues = useMemo(() => toFormValues(business, defaults), [business, defaults]);
  const form = useBusinessForm(initialValues, requiredLangs);
  const values = useStore(form.store, (state) => state.values);
  const name = displayName(values);
  const changed = JSON.stringify(values) !== JSON.stringify(initialValues);
  const confirmLeave = useLeaveGuard(changed);

  const controller = useTabbedForm({
    form,
    // «Информация» есть только у существующего филиала
    tabs: FORM_TABS.filter((item) => item.value !== "info" || business),
    initialTab: "main",
    warnings: getTabWarnings(values, requiredLangs),
    fieldTab: FIELD_TAB,
    fieldLabels: FIELD_LABEL,
    serverErrors: toServerFieldErrors,
    errorMessages: BUSINESS_ERROR_MESSAGES,
    savedMessage: business ? `изменения в ${quote(name)} сохранены` : `филиал ${quote(name)} создан`,
    save: (formValues: BusinessFormValues) => {
      const input = toBusinessInput(formValues);
      return business
        ? updateBusiness.mutateAsync({ id: business.id, input })
        : createBusiness.mutateAsync(input);
    },
    onSaved: (saved) => {
      // Ссылки могли дополниться, а пустые номера пропасть: форма показывает сохранённое
      form.reset(toFormValues(saved, defaults));
      onSaved(saved);
    },
  });

  return (
    <TabbedForm
      controller={controller}
      title={name}
      subtitle={pickLocalized(values, "address")}
      media={<MediaThumb media={values.logo} size="md" />}
      submitLabel={business ? "сохранить" : "создать"}
      onCancel={() => confirmLeave(onCancel)}
      panels={{
        main: <MainTab form={form} lang={lang} onLangChange={setLang} requiredLangs={requiredLangs} />,
        appearance: (
          <AppearanceTab form={form} renderLogoPicker={renderLogoPicker} renderCoverPicker={renderCoverPicker} />
        ),
        contacts: <ContactsTab form={form} lang={lang} onLangChange={setLang} />,
        links: <LinksTab form={form} />,
        schedule: <ScheduleTab form={form} />,
        service: <ServiceTab form={form} />,
        visibility: <VisibilityTab form={form} isDefaultLocked={initialValues.isDefault} />,
        info: business && <RecordInfo record={business} />,
      }}
    />
  );
};

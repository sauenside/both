"use client";

import { useMemo, useState } from "react";
import { useStore } from "@tanstack/react-form";
import { useEnabledLangs } from "@/entities/settings";
import { VACANCY_ERROR_MESSAGES, useCreateVacancy, useUpdateVacancy, type Vacancy } from "@/entities/vacancy";
import { PANEL_LANG, type Lang } from "@/shared/config/langs";
import { quote } from "@/shared/lib/formatters";
import { displayName } from "@/shared/lib/localized";
import { useLeaveGuard } from "@/shared/ui/form/leave-guard";
import { RecordInfo } from "@/shared/ui/form/record-info";
import { TabbedForm, useTabbedForm } from "@/shared/ui/form/tabbed-form";
import { DisplaySettings } from "@/shared/ui/form/visibility-settings";
import { toServerFieldErrors } from "../lib/to-server-field-errors";
import { FIELD_LABEL, FIELD_TAB, FORM_TABS, getTabWarnings } from "../model/form-tabs.config";
import { useVacancyForm } from "../model/use-vacancy-form";
import { toFormValues, toVacancyInput, type VacancyFormValues } from "../model/vacancy-form.schema";
import { ContactsTab } from "./tabs/contacts-tab";
import { MainTab } from "./tabs/main-tab";
import { TermsTab } from "./tabs/terms-tab";

type VacancyFormProps = {
  // Есть — изменение, нет — создание
  vacancy: Vacancy | undefined;
  defaultPosition: number;
  // После сохранения: получает сохранённую вакансию
  onSaved: (vacancy: Vacancy) => void;
  // «Отмена»: несохранённые изменения сначала подтверждаются
  onCancel: () => void;
};

// Форма вакансии на странице: создание и изменение
export const VacancyForm = ({ vacancy, defaultPosition, onSaved, onCancel }: VacancyFormProps) => {
  const createVacancy = useCreateVacancy();
  const updateVacancy = useUpdateVacancy();
  const [lang, setLang] = useState<Lang>(PANEL_LANG);
  const requiredLangs = useEnabledLangs();

  // Значения, с которыми форма открылась; после сохранения изменений — новые значения записи
  const initialValues = useMemo(() => toFormValues(vacancy, defaultPosition), [vacancy, defaultPosition]);
  const form = useVacancyForm(initialValues, requiredLangs);
  const values = useStore(form.store, (state) => state.values);
  const name = displayName(values);
  const changed = JSON.stringify(values) !== JSON.stringify(initialValues);
  const confirmLeave = useLeaveGuard(changed);

  const controller = useTabbedForm({
    form,
    // «Информация» есть только у существующей вакансии
    tabs: FORM_TABS.filter((item) => item.value !== "info" || vacancy),
    initialTab: "main",
    warnings: getTabWarnings(values, requiredLangs),
    fieldTab: FIELD_TAB,
    fieldLabels: FIELD_LABEL,
    serverErrors: toServerFieldErrors,
    errorMessages: VACANCY_ERROR_MESSAGES,
    savedMessage: vacancy ? `изменения в ${quote(name)} сохранены` : `вакансия ${quote(name)} создана`,
    save: (formValues: VacancyFormValues) => {
      const input = toVacancyInput(formValues);
      return vacancy ? updateVacancy.mutateAsync({ id: vacancy.id, input }) : createVacancy.mutateAsync(input);
    },
    onSaved: (saved) => {
      // Сервер убирает лишние пробелы: форма показывает сохранённое
      form.reset(toFormValues(saved, defaultPosition));
      onSaved(saved);
    },
  });

  return (
    <TabbedForm
      controller={controller}
      title={name}
      submitLabel={vacancy ? "сохранить" : "создать"}
      onCancel={() => confirmLeave(onCancel)}
      panels={{
        main: <MainTab form={form} lang={lang} onLangChange={setLang} requiredLangs={requiredLangs} />,
        terms: <TermsTab form={form} />,
        contacts: <ContactsTab form={form} />,
        visibility: (
          <DisplaySettings form={form} idPrefix="vacancy" hint="если набор закрыт, выключите, вакансия исчезнет с сайта" />
        ),
        info: vacancy && <RecordInfo record={vacancy} />,
      }}
    />
  );
};

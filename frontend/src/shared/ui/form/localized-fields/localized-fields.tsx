"use client";

import { useStore } from "@tanstack/react-form";
import { LANGS, type Lang } from "@/shared/config/langs";
import type { AnyForm } from "@/shared/lib/form";
import { missingLangs } from "@/shared/lib/localized";
import { Input } from "../../controls/input";
import { Textarea } from "../../controls/textarea";
import { Field } from "../field";
import { LangSwitch } from "../lang-switch";
import { LangPanel } from "./lang-panel";

const NAME_FIELD = { key: "name", label: "название", missingHint: "нет названия" };

const DESCRIPTION_FIELD = { key: "description", label: "описание", rows: 3 };

type LocalizedFieldsProps = {
  // Форма с полями nameRu/Kk/En и, если есть описание, descriptionRu/Kk/En
  form: AnyForm;
  // Если у записи вместо названия и описания, например, заголовок и текст
  nameField?: typeof NAME_FIELD;
  descriptionField?: typeof DESCRIPTION_FIELD;
  idPrefix: string;
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  // Включённые на сайте языки: только на них название обязательно
  requiredLangs: readonly Lang[];
  namePlaceholders?: Partial<Record<Lang, string>>;
  // Без него у записи только название
  descriptionPlaceholder?: string;
  // Например, собрать slug из русского названия
  onNameChange?: (lang: Lang, value: string) => void;
};

// Название и, если есть, описание на трёх языках: язык выбирается в строке подписи «название», незаполненные
// помечены в списке языков, а уведомление о них показывает форма при попытке сохранить
export const LocalizedFields = ({
  form,
  nameField = NAME_FIELD,
  descriptionField = DESCRIPTION_FIELD,
  idPrefix,
  lang,
  onLangChange,
  requiredLangs,
  namePlaceholders = {},
  descriptionPlaceholder,
  onNameChange,
}: LocalizedFieldsProps) => {
  const values = useStore(form.store, (state) => state.values);
  const missing = missingLangs(values, nameField.key, requiredLangs);

  const languageSwitch = (
    <LangSwitch
      lang={lang}
      onLangChange={onLangChange}
      getHint={(value) =>
        !requiredLangs.includes(value) ? "выключен на сайте" : missing.includes(value) ? nameField.missingHint : undefined
      }
    />
  );

  return LANGS.map((value) => (
    <LangPanel key={value} value={value} lang={lang}>
      <form.Field name={`${nameField.key}${value}`}>
        {(field) => (
          <Field label={nameField.label} htmlFor={`${idPrefix}-${nameField.key}-${value}`} aside={languageSwitch}>
            <Input
              id={`${idPrefix}-${nameField.key}-${value}`}
              value={field.state.value}
              placeholder={namePlaceholders[value]}
              invalid={field.state.meta.errors.length > 0}
              onChange={(event) => {
                field.handleChange(event.target.value);
                onNameChange?.(value, event.target.value);
              }}
            />
          </Field>
        )}
      </form.Field>
      {descriptionPlaceholder && (
        <form.Field name={`${descriptionField.key}${value}`}>
          {(field) => (
            <Field label={descriptionField.label} htmlFor={`${idPrefix}-${descriptionField.key}-${value}`}>
              <Textarea
                id={`${idPrefix}-${descriptionField.key}-${value}`}
                rows={descriptionField.rows}
                value={field.state.value}
                placeholder={descriptionPlaceholder}
                invalid={field.state.meta.errors.length > 0}
                onChange={(event) => field.handleChange(event.target.value)}
              />
            </Field>
          )}
        </form.Field>
      )}
    </LangPanel>
  ));
};

import { LANGS, type Lang } from "@/shared/config/langs";
import { Input } from "@/shared/ui/controls/input";
import { Field } from "@/shared/ui/form/field";
import { LangSwitch } from "@/shared/ui/form/lang-switch";
import { LangPanel } from "@/shared/ui/form/localized-fields";
import type { BusinessForm } from "../../model/use-business-form";
import { PhonesField } from "./phones-field";
import { TextField } from "./text-field";

type ContactsTabProps = {
  form: BusinessForm;
  lang: Lang;
  onLangChange: (lang: Lang) => void;
};

// Как связаться и как найти
export const ContactsTab = ({ form, lang, onLangChange }: ContactsTabProps) => (
  <>
    <TextField
      form={form}
      name="email"
      label="почта"
      type="email"
      placeholder="hello@milady.com"
    />

    {LANGS.map((value) => (
      <LangPanel key={value} value={value} lang={lang}>
        <form.Field name={`address${value}`}>
          {(field) => (
            <Field
              label="адрес"
              htmlFor={`business-address-${value}`}
              aside={
                <LangSwitch
                  lang={lang}
                  onLangChange={onLangChange}
                  getHint={(other) =>
                    form.getFieldValue(`address${other}`).trim()
                      ? undefined
                      : "нет адреса"
                  }
                />
              }
            >
              <Input
                id={`business-address-${value}`}
                value={field.state.value}
                placeholder="например, Алматы, проспект Абая 10"
                invalid={field.state.meta.errors.length > 0}
                onChange={(event) => field.handleChange(event.target.value)}
              />
            </Field>
          )}
        </form.Field>
      </LangPanel>
    ))}

    <TextField
      form={form}
      name="mapUrl"
      label="ссылка на карту"
      type="url"
      placeholder="https://2gis.kz/…"
      hint="2GIS, Google или Яндекс Карты"
    />
    <TextField
      form={form}
      name="siteUrl"
      label="сайт филиала"
      type="url"
      placeholder="https://milady.com"
      hint="у каждого филиала свой сайт и свой каталог, сюда попадёт покупатель, если выберет этот филиал"
    />

    <PhonesField form={form} />
  </>
);

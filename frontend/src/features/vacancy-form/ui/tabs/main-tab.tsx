import type { Lang } from "@/shared/config/langs";
import { LocalizedFields } from "@/shared/ui/form/localized-fields";
import { PositionField } from "@/shared/ui/form/position-field";
import { SlugField, followName } from "@/shared/ui/form/slug-field";
import type { VacancyForm } from "../../model/use-vacancy-form";

const NAME_PLACEHOLDERS: Record<Lang, string> = {
  Ru: "например, бариста",
  Kk: "мысалы, бариста",
  En: "for example, barista",
};

const DESCRIPTION_FIELD = { key: "description", label: "описание", rows: 12 };

type MainTabProps = {
  form: VacancyForm;
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  requiredLangs: readonly Lang[];
};

// Название и описание на трёх языках, адрес на сайте и место в списке
export const MainTab = ({ form, lang, onLangChange, requiredLangs }: MainTabProps) => (
  <>
    <LocalizedFields
      form={form}
      descriptionField={DESCRIPTION_FIELD}
      idPrefix="vacancy"
      lang={lang}
      onLangChange={onLangChange}
      requiredLangs={requiredLangs}
      namePlaceholders={NAME_PLACEHOLDERS}
      descriptionPlaceholder="обязанности, требования, график, абзацы сохранятся"
      onNameChange={followName(form)}
    />
    <SlugField
      form={form}
      idPrefix="vacancy"
      placeholder="barista"
      hint="часть ссылки на вакансию, собирается из русского названия, можно изменить"
    />
    <PositionField form={form} idPrefix="vacancy" />
  </>
);

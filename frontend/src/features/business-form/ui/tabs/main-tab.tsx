import type { Lang } from "@/shared/config/langs";
import { LocalizedFields } from "@/shared/ui/form/localized-fields";
import { PositionField } from "@/shared/ui/form/position-field";
import type { BusinessForm } from "../../model/use-business-form";

const NAME_PLACEHOLDERS: Record<Lang, string> = {
  Ru: "например, Milady на Абая",
  Kk: "мысалы, Абайдағы Milady",
  En: "for example, Milady on Abay",
};

type MainTabProps = {
  form: BusinessForm;
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  requiredLangs: readonly Lang[];
};

// Название и описание на трёх языках и место в списке
export const MainTab = ({ form, lang, onLangChange, requiredLangs }: MainTabProps) => (
  <>
    <LocalizedFields
      form={form}
      idPrefix="business"
      lang={lang}
      onLangChange={onLangChange}
      requiredLangs={requiredLangs}
      namePlaceholders={NAME_PLACEHOLDERS}
      descriptionPlaceholder="коротко о вас, покупатели увидят это на сайте"
    />
    <PositionField form={form} idPrefix="business" />
  </>
);

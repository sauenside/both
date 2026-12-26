import type { Lang } from "@/shared/config/langs";
import { LocalizedFields } from "@/shared/ui/form/localized-fields";
import { PositionField } from "@/shared/ui/form/position-field";
import { SlugField, followName } from "@/shared/ui/form/slug-field";
import type { PromotionForm } from "../../model/use-promotion-form";

const NAME_PLACEHOLDERS: Record<Lang, string> = {
  Ru: "например, кофе дня",
  Kk: "мысалы, күн кофесі",
  En: "for example, coffee of the day",
};

type MainTabProps = {
  form: PromotionForm;
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  requiredLangs: readonly Lang[];
};

// Название и описание на трёх языках, адрес на сайте и место в списке
export const MainTab = ({ form, lang, onLangChange, requiredLangs }: MainTabProps) => (
  <>
    <LocalizedFields
      form={form}
      idPrefix="promotion"
      lang={lang}
      onLangChange={onLangChange}
      requiredLangs={requiredLangs}
      namePlaceholders={NAME_PLACEHOLDERS}
      descriptionPlaceholder="условия акции простыми словами"
      onNameChange={followName(form)}
    />
    <SlugField
      form={form}
      idPrefix="promotion"
      placeholder="kofe-dnya"
      hint="часть ссылки на акцию, собирается из русского названия, можно изменить"
    />
    <PositionField form={form} idPrefix="promotion" />
  </>
);

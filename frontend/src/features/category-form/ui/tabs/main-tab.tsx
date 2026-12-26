import type { Lang } from "@/shared/config/langs";
import { LocalizedFields } from "@/shared/ui/form/localized-fields";
import { SlugField, followName } from "@/shared/ui/form/slug-field";
import type { CategoryForm } from "../../model/use-category-form";

const NAME_PLACEHOLDERS: Record<Lang, string> = {
  Ru: "например, молочные продукты",
  Kk: "мысалы, сүт өнімдері",
  En: "for example, dairy",
};

type MainTabProps = {
  form: CategoryForm;
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  requiredLangs: readonly Lang[];
};

// Название и описание на трёх языках, адрес на сайте
export const MainTab = ({ form, lang, onLangChange, requiredLangs }: MainTabProps) => (
  <>
    <LocalizedFields
      form={form}
      idPrefix="category"
      lang={lang}
      onLangChange={onLangChange}
      requiredLangs={requiredLangs}
      namePlaceholders={NAME_PLACEHOLDERS}
      descriptionPlaceholder="коротко о том, что лежит в категории"
      onNameChange={followName(form)}
    />

    <SlugField
      form={form}
      idPrefix="category"
      placeholder="molochnye-produkty"
      hint="часть ссылки на категорию, собирается из русского названия, можно изменить"
    />
  </>
);

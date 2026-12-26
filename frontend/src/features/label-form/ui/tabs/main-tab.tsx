import type { Lang } from "@/shared/config/langs";
import { LocalizedFields } from "@/shared/ui/form/localized-fields";
import { PositionField } from "@/shared/ui/form/position-field";
import type { LabelForm } from "../../model/use-label-form";

const NAME_PLACEHOLDERS: Record<Lang, string> = {
  Ru: "например, новинка",
  Kk: "мысалы, жаңа",
  En: "for example, new",
};

type MainTabProps = {
  form: LabelForm;
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  requiredLangs: readonly Lang[];
};

// Название на трёх языках и место среди других меток товара
export const MainTab = ({ form, lang, onLangChange, requiredLangs }: MainTabProps) => (
  <>
    <LocalizedFields
      form={form}
      idPrefix="label"
      lang={lang}
      onLangChange={onLangChange}
      requiredLangs={requiredLangs}
      namePlaceholders={NAME_PLACEHOLDERS}
    />

    <PositionField form={form} idPrefix="label" />
  </>
);

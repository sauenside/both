import type { Lang } from "@/shared/config/langs";
import { LocalizedFields } from "@/shared/ui/form/localized-fields";
import { NoteField } from "@/shared/ui/form/note-field";
import { PositionField } from "@/shared/ui/form/position-field";
import type { ModifierForm } from "../../model/use-modifier-form";

const NAME_PLACEHOLDERS: Record<Lang, string> = {
  Ru: "например, объём",
  Kk: "мысалы, көлемі",
  En: "for example, volume",
};

type MainTabProps = {
  form: ModifierForm;
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  requiredLangs: readonly Lang[];
};

// Название и описание на трёх языках, заметка для себя и место в списке
export const MainTab = ({ form, lang, onLangChange, requiredLangs }: MainTabProps) => (
  <>
    <LocalizedFields
      form={form}
      idPrefix="modifier"
      lang={lang}
      onLangChange={onLangChange}
      requiredLangs={requiredLangs}
      namePlaceholders={NAME_PLACEHOLDERS}
      descriptionPlaceholder="подсказка покупателю, что здесь выбирают"
    />

    <NoteField
      form={form}
      idPrefix="modifier"
      placeholder="например, для кофе"
      hint="покупатели её не видят, помогает отличить одинаковые названия"
    />

    <PositionField form={form} idPrefix="modifier" />
  </>
);

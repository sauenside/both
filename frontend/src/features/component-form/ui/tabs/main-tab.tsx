import type { Lang } from "@/shared/config/langs";
import { Switch } from "@/shared/ui/controls/switch";
import { LocalizedFields } from "@/shared/ui/form/localized-fields";
import { NoteField } from "@/shared/ui/form/note-field";
import { PositionField } from "@/shared/ui/form/position-field";
import { SettingList, SettingRow } from "@/shared/ui/form/setting-row";
import type { ComponentForm } from "../../model/use-component-form";

const NAME_PLACEHOLDERS: Record<Lang, string> = {
  Ru: "например, молоко",
  Kk: "мысалы, сүт",
  En: "for example, milk",
};

type MainTabProps = {
  form: ComponentForm;
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  requiredLangs: readonly Lang[];
};

// Название и описание на трёх языках, заметка для себя, пометка «аллерген» и место в списке
export const MainTab = ({ form, lang, onLangChange, requiredLangs }: MainTabProps) => (
  <>
    <LocalizedFields
      form={form}
      idPrefix="component"
      lang={lang}
      onLangChange={onLangChange}
      requiredLangs={requiredLangs}
      namePlaceholders={NAME_PLACEHOLDERS}
      descriptionPlaceholder="коротко о компоненте, например откуда он"
    />

    <NoteField
      form={form}
      idPrefix="component"
      placeholder="например, для кофе"
      hint="покупатели её не видят, отличает «молоко» для кофе от «молоко» для выпечки"
    />

    <SettingList>
      <form.Field name="isAllergen">
        {(field) => (
          <SettingRow
            controlId="component-allergen"
            label="аллерген"
            hint="покупатель увидит предупреждение у всех товаров с этим компонентом"
            control={
              <Switch
                id="component-allergen"
                checked={field.state.value}
                onChange={(value) => field.handleChange(value)}
              />
            }
          />
        )}
      </form.Field>
    </SettingList>

    <PositionField form={form} idPrefix="component" />
  </>
);

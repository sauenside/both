import { useStore } from "@tanstack/react-form";
import { Plus } from "lucide-react";
import { ICON_SIZE, ICON_STROKE } from "@/shared/config/icon";
import type { Lang } from "@/shared/config/langs";
import { TEXT_CASE } from "@/shared/config/text-case";
import { formatText } from "@/shared/lib/formatters";
import { Button } from "@/shared/ui/controls/button";
import { EditableList } from "@/shared/ui/form/editable-list";
import { FormActions } from "@/shared/ui/form/form-actions";
import { LangSwitch } from "@/shared/ui/form/lang-switch";
import { createOption } from "../../model/modifier-form.schema";
import type { ModifierForm } from "../../model/use-modifier-form";
import { OptionRow } from "./option-row";

type OptionsTabProps = {
  form: ModifierForm;
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  // На этом языке название варианта обязательно, на остальных пустое заменится им
  defaultLang: Lang;
};

// Варианты в том порядке, в котором их увидит покупатель
export const OptionsTab = ({ form, lang, onLangChange, defaultLang }: OptionsTabProps) => {
  const options = useStore(form.store, (state) => state.values.options);

  return (
    <>
      <EditableList
        title={
          <>
            {formatText("название", TEXT_CASE.label)}
            <LangSwitch
              lang={lang}
              onLangChange={onLangChange}
              align="start"
              getHint={(value) => (value === defaultLang ? "обязательно" : "можно не заполнять")}
            />
          </>
        }
        valueTitle={formatText("доплата, ₸", TEXT_CASE.label)}
      >
        {options.map((option, index) => (
          <OptionRow
            key={option.key}
            form={form}
            option={option}
            index={index}
            isLast={index === options.length - 1}
            lang={lang}
            defaultLang={defaultLang}
          />
        ))}
      </EditableList>

      <FormActions>
        <Button onClick={() => form.pushFieldValue("options", createOption())}>
          <Plus size={ICON_SIZE.medium} strokeWidth={ICON_STROKE.bold} />
          добавить вариант
        </Button>
      </FormActions>
    </>
  );
};

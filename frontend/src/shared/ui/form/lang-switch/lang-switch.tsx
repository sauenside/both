import { LANGS, LANG_LABEL, type Lang } from "@/shared/config/langs";
import { Dropdown, MenuItem } from "../../overlays/dropdown";

type LangSwitchProps = {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  align?: "start" | "end";
  // Пояснение у языка, например «нет названия»
  getHint: (lang: Lang) => string | undefined;
};

// На каком языке сейчас вводим тексты
export const LangSwitch = ({ lang, onLangChange, align = "end", getHint }: LangSwitchProps) => (
  <Dropdown label={LANG_LABEL[lang]} align={align} variant="compact">
    {(close) =>
      LANGS.map((value) => (
        <MenuItem
          key={value}
          checked={lang === value}
          hint={getHint(value)}
          onClick={() => {
            onLangChange(value);
            close();
          }}
        >
          {LANG_LABEL[value]}
        </MenuItem>
      ))
    }
  </Dropdown>
);

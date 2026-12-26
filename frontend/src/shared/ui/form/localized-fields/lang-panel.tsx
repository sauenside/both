import type { ReactNode } from "react";
import type { Lang } from "@/shared/config/langs";
import "./localized-fields.css";

type LangPanelProps = {
  // Язык этих полей и язык, который выбран сейчас
  value: Lang;
  lang: Lang;
  children: ReactNode;
};

// Поля одного языка. Смонтированы поля всех языков, виден выбранный:
// иначе ошибка поля другого языка терялась бы
export const LangPanel = ({ value, lang, children }: LangPanelProps) => (
  <div className="localized-fields-lang" hidden={value !== lang}>
    {children}
  </div>
);

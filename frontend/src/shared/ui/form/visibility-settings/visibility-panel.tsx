import type { ReactNode } from "react";
import { TEXT_CASE } from "@/shared/config/text-case";
import { formatText } from "@/shared/lib/formatters";
import { SettingList } from "../setting-row";
import "./visibility-settings.css";

type VisibilityPanelProps = {
  // Что видит покупатель при выбранных настройках
  status: ReactNode;
  // Строки SettingRow
  children: ReactNode;
};

// Переключатели видимости и итог «Сейчас для покупателей»
export const VisibilityPanel = ({ status, children }: VisibilityPanelProps) => (
  <div className="visibility-settings">
    <SettingList>{children}</SettingList>
    <div className="visibility-settings-summary">
      {formatText("сейчас для покупателей:", TEXT_CASE.hint)}
      {status}
    </div>
  </div>
);

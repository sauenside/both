"use client";

import clsx from "clsx";
import { LayoutGrid, LayoutList } from "lucide-react";
import { ICON_SIZE } from "@/shared/config/icon";
import { TEXT_CASE } from "@/shared/config/text-case";
import { formatText } from "@/shared/lib/formatters";
import { IconButton } from "@/shared/ui/controls/icon-button";
import { useMenuViewStore } from "../model/menu-view.store";
import "./view-switch.css";

const VIEW_OPTIONS = [
  { value: "vertical", label: "вертикальная", icon: LayoutGrid },
  { value: "horizontal", label: "горизонтальная", icon: LayoutList },
] as const;

export const ViewSwitch = () => {
  const { view, setView } = useMenuViewStore();

  return (
    <div className="board-view-switch">
      {VIEW_OPTIONS.map(({ value, label, icon: Icon }) => (
        <IconButton
          key={value}
          className={clsx(view === value && "is-active")}
          onClick={() => setView(value)}
        >
          <Icon size={ICON_SIZE.medium} />
          <div className="board-view-label">{formatText(label, TEXT_CASE.button)}</div>
        </IconButton>
      ))}
    </div>
  );
};

"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { ChevronLeft, Zap } from "lucide-react";
import { ICON_SIZE } from "@/shared/config/icon";
import { findActive } from "@/shared/config/navigation";
import { TEXT_CASE } from "@/shared/config/text-case";
import { formatText } from "@/shared/lib/formatters";
import { IconButton } from "@/shared/ui/controls/icon-button";
import { Popover } from "@/shared/ui/overlays/popover";
import { useCustomHeaderTitle } from "../model/header.store";
import "./header.css";

type HeaderProps = {
  start: ReactNode;
};

const HeaderTitle = () => {
  const pathname = usePathname();
  const custom = useCustomHeaderTitle();
  const item = findActive(pathname)?.item;
  const title = formatText(custom?.title ?? item?.label ?? "", TEXT_CASE.title);

  return !custom && item?.description ? (
    <Popover key={pathname} trigger={title} triggerClassName="header-title">
      {formatText(item.description, TEXT_CASE.hint)}
    </Popover>
  ) : (
    <div className="header-title">{title}</div>
  );
};

export const Header = ({ start }: HeaderProps) => {
  const backHref = useCustomHeaderTitle()?.backHref;

  return (
    <div className={clsx("header", backHref && "has-back")}>
      {backHref ? (
        <Link href={backHref} className="header-back-link">
          <ChevronLeft size={ICON_SIZE.large} />
        </Link>
      ) : (
        <div className="header-start">{start}</div>
      )}
      <HeaderTitle />
      <IconButton>
        <Zap size={ICON_SIZE.medium} />
      </IconButton>
    </div>
  );
};

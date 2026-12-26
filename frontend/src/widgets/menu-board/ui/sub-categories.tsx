"use client";

import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import clsx from "clsx";
import type { CategoryListItem } from "@/entities/category";
import { ICON_SIZE, ICON_STROKE } from "@/shared/config/icon";
import { ROUTES } from "@/shared/config/routes";
import { TEXT_CASE } from "@/shared/config/text-case";
import { formatText } from "@/shared/lib/formatters";
import { displayName } from "@/shared/lib/localized";
import { getVisibility } from "@/shared/lib/visibility";
import { Button } from "@/shared/ui/controls/button";
import { useActiveScroll } from "../model/use-active-scroll";
import { useSectionScroll } from "../model/use-section-scroll";
import "./sub-categories.css";

// Подкатегории кнопками: нажатие прокручивает к их товарам, первой — «создать»
export const SubCategories = ({ category }: { category: CategoryListItem }) => {
  const router = useRouter();
  const subcategories = category.children ?? [];
  const { activeId, barRef, scrollToSection } = useSectionScroll(subcategories.map(({ id }) => id));
  const stripRef = useActiveScroll(activeId);

  return (
    <div ref={barRef} className="board-part board-bar">
      <div className="board-part-title">{formatText("подкатегории", TEXT_CASE.title)}</div>
      <div ref={stripRef} className="board-strip">
        <Button onClick={() => router.push(ROUTES.categoryNew(category.id, "menu"))}>
          <Plus size={ICON_SIZE.medium} strokeWidth={ICON_STROKE.bold} />
          создать
        </Button>
        {subcategories.map((subcategory) => {
          const isActive = subcategory.id === activeId;

          return (
            <Button
              key={subcategory.id}
              variant={isActive ? "primary" : "default"}
              className={clsx(isActive && "is-active", getVisibility(subcategory) !== "available" && "is-pale")}
              onClick={() => scrollToSection(subcategory.id)}
            >
              {displayName(subcategory)}
            </Button>
          );
        })}
      </div>
    </div>
  );
};

"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import clsx from "clsx";
import { CategoryMedia, type CategoryListItem } from "@/entities/category";
import { ROUTES } from "@/shared/config/routes";
import { TEXT_CASE } from "@/shared/config/text-case";
import { formatText } from "@/shared/lib/formatters";
import { displayName } from "@/shared/lib/localized";
import { getVisibility, VISIBILITY_LABEL } from "@/shared/lib/visibility";
import { Hint } from "@/shared/ui/primitives/hint";
import { Thumb, THUMB_ICON_SIZE } from "@/shared/ui/primitives/thumb";
import { useActiveScroll } from "../model/use-active-scroll";
import "./categories.css";

type CategoriesProps = {
  categories: CategoryListItem[];
  activeId?: string;
  onSelect: (id: string) => void;
};

// Корневые категории квадратами, первой — «создать»
export const Categories = ({ categories, activeId, onSelect }: CategoriesProps) => {
  const stripRef = useActiveScroll(activeId);

  return (
    <div className="board-part">
      <div className="board-part-title">{formatText("категории", TEXT_CASE.title)}</div>
      <div ref={stripRef} className="board-strip board-tiles">
        <Link href={ROUTES.categoryNew(null, "menu")} className="board-tile">
          <Thumb size="lg">
            <Plus size={THUMB_ICON_SIZE.lg} />
          </Thumb>
          {formatText("создать", TEXT_CASE.button)}
        </Link>
        {categories.map((category) => {
          const status = getVisibility(category);

          return (
            <button
              key={category.id}
              type="button"
              className={clsx(
                "board-tile",
                category.id === activeId && "is-active",
                status !== "available" && "is-pale",
              )}
              onClick={() => onSelect(category.id)}
            >
              <CategoryMedia
                mediaType={category.mediaType}
                emoji={category.emoji}
                picture={category.picture}
                size="lg"
              />
              {displayName(category)}
              {status !== "available" && <Hint>{VISIBILITY_LABEL[status]}</Hint>}
            </button>
          );
        })}
      </div>
    </div>
  );
};

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Pencil, Plus } from "lucide-react";
import clsx from "clsx";
import type { CategoryListItem } from "@/entities/category";
import { useCategoryProducts } from "@/entities/product";
import { ICON_SIZE } from "@/shared/config/icon";
import { ROUTES } from "@/shared/config/routes";
import { TEXT_CASE } from "@/shared/config/text-case";
import { formatText } from "@/shared/lib/formatters";
import { displayName } from "@/shared/lib/localized";
import { getVisibility, VISIBILITY_LABEL } from "@/shared/lib/visibility";
import { IconButton } from "@/shared/ui/controls/icon-button";
import { Hint } from "@/shared/ui/primitives/hint";
import { Spinner } from "@/shared/ui/primitives/spinner";
import { Thumb, THUMB_ICON_SIZE } from "@/shared/ui/primitives/thumb";
import { FormPageState } from "@/shared/ui/templates/form-page";
import { useMenuViewStore } from "../model/menu-view.store";
import { toSectionId } from "../model/use-section-scroll";
import { ProductCard } from "./product-card";
import "./products.css";

// Товары карточками: сначала самой категории, потом каждой подкатегории. Первой в группе — «товар» с плюсом
export const Products = ({ category }: { category: CategoryListItem }) => {
  const router = useRouter();
  const { data: products, isError } = useCategoryProducts(category.id);
  const isVertical = useMenuViewStore(({ view }) => view === "vertical");
  const thumbSize = isVertical ? "fill" : "md";

  if (isError) {
    return <FormPageState>{formatText("не удалось загрузить товары, обновите страницу", TEXT_CASE.hint)}</FormPageState>;
  }

  if (!products) {
    return (
      <FormPageState>
        <Spinner size={ICON_SIZE.large} />
      </FormPageState>
    );
  }

  return (
    <div className="board-sections">
      {[category, ...(category.children ?? [])].map((section) => {
        const status = getVisibility(section);

        return (
          <div key={section.id} id={toSectionId(section.id)} className="board-section">
            <div className="board-section-head">
              <div className="board-section-title">{displayName(section)}</div>
              <IconButton onClick={() => router.push(ROUTES.category(section.id, "menu"))}>
                <Pencil size={ICON_SIZE.small} />
              </IconButton>
              {status !== "available" && <Hint>{VISIBILITY_LABEL[status]}</Hint>}
            </div>
            <div className={clsx("board-cards", isVertical && "is-vertical")}>
              <Link href={ROUTES.productNew(section.id, "menu")} className="board-card">
                <Thumb size={thumbSize}>
                  <Plus size={THUMB_ICON_SIZE[thumbSize]} />
                </Thumb>
                <div className="board-card-name">{formatText("товар", TEXT_CASE.button)}</div>
              </Link>
              {products
                .filter((product) => product.categoryId === section.id)
                .map((product) => (
                  <ProductCard key={product.id} product={product} thumbSize={thumbSize} />
                ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

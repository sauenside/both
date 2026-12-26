"use client";

import { useState } from "react";
import { useCategoryTree } from "@/entities/category";
import { ICON_SIZE } from "@/shared/config/icon";
import { TEXT_CASE } from "@/shared/config/text-case";
import { formatText } from "@/shared/lib/formatters";
import { Spinner } from "@/shared/ui/primitives/spinner";
import { FormPageState } from "@/shared/ui/templates/form-page";
import { Categories } from "./categories";
import { Products } from "./products";
import { SubCategories } from "./sub-categories";
import { ViewSwitch } from "./view-switch";
import "./menu-board.css";

export const MenuBoard = () => {
  const { data: categories, isError } = useCategoryTree();
  // Нигде не запоминается: меню всегда открывается с первой категории
  const [categoryId, setCategoryId] = useState<string | null>(null);

  if (isError) {
    return (
      <FormPageState>
        {formatText("не удалось загрузить меню, обновите страницу", TEXT_CASE.hint)}
      </FormPageState>
    );
  }

  if (!categories) {
    return (
      <FormPageState>
        <Spinner size={ICON_SIZE.large} />
      </FormPageState>
    );
  }

  const category = categories.find(({ id }) => id === categoryId) ?? categories.at(0);

  if (!category) {
    return (
      <div className="board">
        <Categories categories={categories} onSelect={setCategoryId} />
        <FormPageState>{formatText("категорий пока нет, создайте первую", TEXT_CASE.hint)}</FormPageState>
      </div>
    );
  }

  return (
    <div className="board">
      <Categories categories={categories} activeId={category.id} onSelect={setCategoryId} />
      <SubCategories key={category.id} category={category} />
      <ViewSwitch />
      <Products category={category} />
    </div>
  );
};

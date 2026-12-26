import { useEffect, useMemo } from "react";
import type { AttributeOption } from "@/entities/attribute";
import { clearFieldErrors } from "@/shared/lib/form";
import { quote } from "@/shared/lib/formatters";
import { displayName } from "@/shared/lib/localized";
import { toast } from "@/shared/ui/overlays/toast";
import {
  EMPTY_ATTRIBUTE,
  SELECTABLE_ATTRIBUTES_MAX,
  VARIANTS_MAX,
  type AttributeFormValues,
  type AttributesFormValues,
  type GetAvailable,
  type VariantFormValues,
} from "./product-form.schema";
import type { ProductForm } from "./use-product-form";
import { buildVariants, countVariants, getSelectableAttributes, toVariantKey } from "./variants";

const TOAST_ID = "product-attributes";

type ProductAttributesConfig = {
  form: ProductForm;
  getAvailable: GetAvailable;
  // Разновидности, с которыми форма открылась или сохранилась
  savedVariants: VariantFormValues[];
};

// Изменение атрибутов и категории: разновидности пересобираются вместе с ними
export const useProductAttributes = ({ form, getAvailable, savedVariants }: ProductAttributesConfig) => {
  // Всё, что уже было в форме: вернули значение или категорию — вернулись цена, артикул и id разновидности
  const known = useMemo(
    () => new Map(savedVariants.map((variant) => [toVariantKey(variant.valueIds), variant])),
    [savedVariants],
  );

  useEffect(() => () => toast.dismiss(TOAST_ID), []);

  const rebuildVariants = () => {
    const { attributes, categoryId, variants } = form.state.values;
    for (const variant of variants) known.set(toVariantKey(variant.valueIds), variant);
    // Строки сдвинутся, и прежние ошибки оказались бы у чужих
    clearFieldErrors(form, "variants");
    form.setFieldValue(
      "variants",
      buildVariants(getSelectableAttributes(getAvailable(categoryId), attributes), variants, known),
    );
  };

  const changeCategory = (categoryId: string) => {
    form.setFieldValue("categoryId", categoryId);
    rebuildVariants();
  };

  const applyAttributes = (attributes: AttributesFormValues) => {
    form.setFieldValue("attributes", attributes);
    rebuildVariants();
  };

  // Атрибуты с изменением. Без значений покупателю выбирать не из чего, отметка снимается сама
  const withChange = (attributeId: string, patch: Partial<AttributeFormValues>): AttributesFormValues => {
    const { attributes } = form.state.values;
    const changed = { ...(attributes[attributeId] ?? EMPTY_ATTRIBUTE), ...patch };
    const isSelectable = changed.isSelectable && changed.valueIds.length > 0;
    return { ...attributes, [attributeId]: { ...changed, isSelectable } };
  };

  const changeAttribute = (attribute: AttributeOption, patch: Partial<AttributeFormValues>) => {
    const { attributes, categoryId, variants } = form.state.values;
    const next = withChange(attribute.id, patch);
    const wasSelectable = attributes[attribute.id]?.isSelectable ?? false;
    const { isSelectable } = next[attribute.id];

    if (!wasSelectable && !isSelectable) {
      form.setFieldValue("attributes", next);
      return;
    }

    const selectable = getSelectableAttributes(getAvailable(categoryId), next);
    const count = countVariants(selectable);

    if (selectable.length > SELECTABLE_ATTRIBUTES_MAX) {
      toast.warning(`покупатель может выбирать не больше ${SELECTABLE_ATTRIBUTES_MAX} атрибутов`, { id: TOAST_ID });
      return;
    }
    if (count > VARIANTS_MAX) {
      toast.warning("слишком много разновидностей", {
        id: TOAST_ID,
        text: `получилось бы ${count}, а можно не больше ${VARIANTS_MAX}`,
      });
      return;
    }
    if (isSelectable) {
      applyAttributes(next);
      return;
    }

    toast.warning(`убрать ${quote(displayName(attribute))} из выбора покупателя?`, {
      id: TOAST_ID,
      text:
        count === 0
          ? `все разновидности удалятся: ${variants.length}`
          : `разновидностей станет ${count} вместо ${variants.length}`,
      duration: 10000,
      urgent: true,
      actions: [
        // Пока вопрос висел, форму могли изменить: считаем заново
        { label: "убрать", onClick: () => applyAttributes(withChange(attribute.id, patch)) },
        { label: "оставить", onClick: () => undefined },
      ],
    });
  };

  return { changeAttribute, changeCategory };
};

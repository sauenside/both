import { APPEARANCE_RULE_MESSAGES } from "@/entities/media";
import {
  PRODUCT_SKU_TAKEN_MESSAGE,
  PRODUCT_SLUG_TAKEN_MESSAGE,
  PRODUCT_VARIANTS_IN_BUNDLE_MESSAGE,
} from "@/entities/product";
import { createServerFieldErrors, sameFields } from "@/shared/lib/form";
import { localizedFields, localizedKeys } from "@/shared/lib/localized";
import { RULE_MESSAGES } from "@/shared/lib/schemas";
import { PRODUCT_RULE_MESSAGES, type ProductFormValues } from "../model/product-form.schema";

type FormField = keyof ProductFormValues;

// Ошибки полей из ответа API: { поле формы товара: текст }, тексты те же, что у правил формы
export const toServerFieldErrors = createServerFieldErrors<FormField>({
  fields: {
    ...sameFields([
      ...localizedKeys("name"),
      ...localizedKeys("description"),
      "categoryId",
      "slug",
      "sku",
      "position",
      "price",
      "attributes",
      "variants",
      "components",
      "modifiers",
      "labelIds",
      "emoji",
      "availableFrom",
      "availableUntil",
      "bundleGroups",
    ]),
    // В форме фото и товары хранятся объектами, в API — их id
    pictureIds: "pictures",
    recommendationIds: "recommendations",
  },
  rowLists: ["variants", "components", "bundleGroups"],
  fieldMessages: {
    ...localizedFields("name", () => RULE_MESSAGES.nameRequired),
    categoryId: "категория не найдена, выберите другую",
    slug: RULE_MESSAGES.slugPattern,
    sku: PRODUCT_RULE_MESSAGES.sku,
    position: RULE_MESSAGES.position,
    price: PRODUCT_RULE_MESSAGES.price,
    pictures: "одно из фото не найдено или не загрузилось, загрузите его заново",
    attributes: "их изменили в категории или в самом атрибуте, обновите страницу",
    variants: "значения атрибутов изменились, обновите страницу",
    components: "компонент не найден, возможно, его уже удалили",
    modifiers: "модификатор не найден, возможно, его уже удалили",
    labelIds: "метка не найдена, возможно, её уже удалили",
    emoji: APPEARANCE_RULE_MESSAGES.emoji,
    availableFrom: PRODUCT_RULE_MESSAGES.hoursPair,
    availableUntil: PRODUCT_RULE_MESSAGES.hoursPair,
    recommendations: "товар не найден, возможно, его уже удалили",
    bundleGroups: "товар удалили или у него появились разновидности, уберите его из набора",
  },
  codeMessages: {
    PRODUCT_SLUG_TAKEN: { slug: PRODUCT_SLUG_TAKEN_MESSAGE },
    PRODUCT_SKU_TAKEN: { sku: PRODUCT_SKU_TAKEN_MESSAGE, variants: PRODUCT_SKU_TAKEN_MESSAGE },
    PRODUCT_VARIANTS_IN_BUNDLE: { variants: PRODUCT_VARIANTS_IN_BUNDLE_MESSAGE },
  },
});

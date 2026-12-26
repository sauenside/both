import { PROMOTION_SLUG_TAKEN_MESSAGE } from "@/entities/promotion";
import { createServerFieldErrors, sameFields } from "@/shared/lib/form";
import { localizedFields, localizedKeys } from "@/shared/lib/localized";
import { RULE_MESSAGES } from "@/shared/lib/schemas";
import { PROMOTION_RULE_MESSAGES, type PromotionFormValues } from "../model/promotion-form.schema";

type FormField = keyof PromotionFormValues;

// Ошибки полей из ответа API: { поле формы акции: текст }, тексты те же, что у правил формы
export const toServerFieldErrors = createServerFieldErrors<FormField>({
  fields: {
    ...sameFields([
      "slug",
      ...localizedKeys("name"),
      ...localizedKeys("description"),
      "position",
      "discountValue",
      "startsAt",
      "endsAt",
    ]),
    // В форме баннер хранится объектом, в API — id картинки
    pictureId: "picture",
    productIds: "products",
  },
  fieldMessages: {
    ...localizedFields("name", () => RULE_MESSAGES.nameRequired),
    slug: RULE_MESSAGES.slugPattern,
    position: RULE_MESSAGES.position,
    endsAt: PROMOTION_RULE_MESSAGES.period,
    picture: "картинка не найдена или не загрузилась, загрузите её заново",
    products: "товар не найден, возможно, его уже удалили",
  },
  codeMessages: {
    PROMOTION_SLUG_TAKEN: { slug: PROMOTION_SLUG_TAKEN_MESSAGE },
  },
});

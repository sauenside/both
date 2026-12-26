import { z } from "zod";
import { mediaSchema } from "@/entities/media";
import { productRefSchema } from "@/entities/product";
import { discountTypeSchema, type Promotion, type PromotionInput } from "@/entities/promotion";
import type { Lang } from "@/shared/config/langs";
import { INCOMPLETE_DATE, fromDateInput, toDateInput } from "@/shared/lib/date-input";
import { localizedFields, localizedShape, missingLangs } from "@/shared/lib/localized";
import { RULE_MESSAGES, descriptionRule, nameRule, positionRule, slugRule } from "@/shared/lib/schemas";

// Те же границы проверяет сервер
const DISCOUNT_MAX = { PERCENT: 100, AMOUNT: 999_999_999 } as const;
const PRODUCTS_MAX = 1000;

export const PROMOTION_RULE_MESSAGES = {
  percent: `целое число от 1 до ${DISCOUNT_MAX.PERCENT}`,
  amount: "целое число от 1, не длиннее 9 цифр",
  incompleteDate: "укажите дату и время полностью",
  period: "должно быть позже начала",
  products: `не больше ${PRODUCTS_MAX}`,
} as const;

const dateRule = z.string().refine((value) => value !== INCOMPLETE_DATE, PROMOTION_RULE_MESSAGES.incompleteDate);

const formShape = z.object({
  slug: slugRule,
  // true, пока адрес не меняли вручную: тогда он собирается из русского названия
  slugAuto: z.boolean(),
  ...localizedShape("name", nameRule),
  ...localizedShape("description", descriptionRule),
  position: positionRule,
  discountType: discountTypeSchema,
  // Только цифры; важно, если скидка есть, это проверяет getDiscountError
  discountValue: z.string(),
  // Местное время «2026-12-31T23:59», пусто — без границы
  startsAt: dateRule,
  endsAt: dateRule,
  picture: mediaSchema.nullable(),
  products: z.array(productRefSchema).max(PRODUCTS_MAX, PROMOTION_RULE_MESSAGES.products),
  isActive: z.boolean(),
  isEnabled: z.boolean(),
});

export type PromotionFormValues = z.infer<typeof formShape>;

export const getDiscountError = ({
  discountType,
  discountValue,
}: Pick<PromotionFormValues, "discountType" | "discountValue">) => {
  if (discountType === "NONE") return undefined;
  const value = Number(discountValue);
  if (value >= 1 && value <= DISCOUNT_MAX[discountType]) return undefined;
  return discountType === "PERCENT" ? PROMOTION_RULE_MESSAGES.percent : PROMOTION_RULE_MESSAGES.amount;
};

// Даты в одном формате, поэтому строки сравниваются как время
export const isPeriodValid = ({ startsAt, endsAt }: Pick<PromotionFormValues, "startsAt" | "endsAt">) =>
  !startsAt || !endsAt || [startsAt, endsAt].includes(INCOMPLETE_DATE) || endsAt > startsAt;

// requiredLangs — включённые на сайте языки: на них название обязательно, на остальных может быть пустым
export const createPromotionFormSchema = (requiredLangs: readonly Lang[]) =>
  formShape.superRefine((values, ctx) => {
    for (const lang of missingLangs(values, "name", requiredLangs)) {
      ctx.addIssue({ code: "custom", path: [`name${lang}`], message: RULE_MESSAGES.nameRequired });
    }
    const discountError = getDiscountError(values);
    if (discountError) ctx.addIssue({ code: "custom", path: ["discountValue"], message: discountError });
    if (!isPeriodValid(values)) {
      ctx.addIssue({ code: "custom", path: ["endsAt"], message: PROMOTION_RULE_MESSAGES.period });
    }
  });

export const toFormValues = (promotion: Promotion | undefined, defaultPosition: number): PromotionFormValues =>
  promotion
    ? {
        slug: promotion.slug,
        slugAuto: false,
        ...localizedFields("name", (key) => promotion[key]),
        ...localizedFields("description", (key) => promotion[key] ?? ""),
        position: promotion.position,
        discountType: promotion.discountType,
        discountValue: promotion.discountValue === null ? "" : String(promotion.discountValue),
        startsAt: toDateInput(promotion.startsAt),
        endsAt: toDateInput(promotion.endsAt),
        picture: promotion.picture,
        products: promotion.products,
        isActive: promotion.isActive,
        isEnabled: promotion.isEnabled,
      }
    : {
        slug: "",
        slugAuto: true,
        ...localizedFields("name", () => ""),
        ...localizedFields("description", () => ""),
        position: defaultPosition,
        discountType: "PERCENT",
        discountValue: "",
        startsAt: "",
        endsAt: "",
        picture: null,
        products: [],
        isActive: true,
        isEnabled: true,
      };

// Пустое описание сервер хранит как null; у акции без скидки значение не отправляем
export const toPromotionInput = ({
  picture,
  products,
  slugAuto: _slugAuto,
  ...values
}: PromotionFormValues): PromotionInput => ({
  ...values,
  slug: values.slug.trim(),
  ...localizedFields("name", (key) => values[key].trim()),
  ...localizedFields("description", (key) => values[key].trim()),
  discountValue: values.discountType === "NONE" ? null : Number(values.discountValue),
  startsAt: fromDateInput(values.startsAt),
  endsAt: fromDateInput(values.endsAt),
  pictureId: picture?.id ?? null,
  productIds: products.map(({ id }) => id),
});

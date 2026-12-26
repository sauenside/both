import { z } from "zod";
import { MeasurementUnit, MediaType, ProductType } from "@/shared/database";
import { idSchema, idSetSchema } from "@/shared/dto";
import { localizedShape } from "@/shared/i18n";
import {
  createZodDto,
  descriptionSchema,
  emojiSchema,
  minuteSchema,
  MONEY_MAX,
  nameSchema,
  optionalTextSchema,
  positionSchema,
  priceSchema,
  slugSchema,
  uniqueListSchema,
} from "@/shared/zod";

const PICTURES_MAX = 50;
const ATTRIBUTES_MAX = 100;
const VALUES_MAX = 200;
const VARIANTS_MAX = 200;
const VARIANT_ATTRIBUTES_MAX = 5;
const COMPONENTS_MAX = 100;
const MODIFIERS_MAX = 50;
const LABELS_MAX = 20;
const RECOMMENDATIONS_MAX = 50;
const BUNDLE_GROUPS_MAX = 20;
const BUNDLE_OPTIONS_MAX = 50;
const BUNDLE_QUANTITY_MAX = 99;

const skuSchema = optionalTextSchema(50);

// Характеристика: заполнено одно поле, какое именно, решает тип атрибута, это проверяет сервис
const productAttributeSchema = z.strictObject({
  attributeId: idSchema,
  valueIds: idSetSchema(VALUES_MAX),
  number: z.number().nullable(),
  boolean: z.boolean().nullable(),
});

// Вложенные списки приходят целиком, позиция строки — её место в списке
export const productVariantSchema = z.strictObject({
  valueIds: idSetSchema(VARIANT_ATTRIBUTES_MAX, 1),
  sku: skuSchema,
  // null — цена товара
  price: priceSchema.nullable(),
  // Фото из галереи товара, null — галерея остаётся как есть
  pictureId: idSchema.nullable(),
  isActive: z.boolean(),
  isEnabled: z.boolean(),
});

export const variantListSchema = <T extends z.ZodType>(variant: T) => z.array(variant).max(VARIANTS_MAX);

const productComponentSchema = z
  .strictObject({
    componentId: idSchema,
    amount: z.number().positive().max(MONEY_MAX).nullable(),
    unit: z.enum(MeasurementUnit).nullable(),
    isRemovable: z.boolean(),
  })
  .refine(({ amount, unit }) => (amount === null) === (unit === null), {
    path: ["unit"],
    message: "expected together: amount and unit",
  });

const productModifierSchema = z.strictObject({
  modifierId: idSchema,
  // Компонент состава, который заменяет выбор; null — ничего, это добавка
  replacedComponentId: idSchema.nullable(),
});

const bundleOptionSchema = z.strictObject({
  productId: idSchema,
  // Доплата к цене набора
  price: priceSchema,
});

// Одно место в наборе; название нужно, только если товаров несколько, это проверяет сервис
export const bundleGroupSchema = z.strictObject({
  ...localizedShape("name", optionalTextSchema(100)),
  quantity: z.number().int().min(1).max(BUNDLE_QUANTITY_MAX),
  options: uniqueListSchema(bundleOptionSchema, "productId", BUNDLE_OPTIONS_MAX).min(1),
});

export const bundleGroupListSchema = <T extends z.ZodType>(group: T) => z.array(group).max(BUNDLE_GROUPS_MAX);

export const createProductSchema = z.strictObject({
  // Задаётся один раз: у набора и товара разное содержимое
  type: z.enum(ProductType).optional(),
  categoryId: idSchema,
  slug: slugSchema,
  sku: skuSchema,
  ...localizedShape("name", nameSchema),
  ...localizedShape("description", descriptionSchema),
  // null — цена по запросу
  price: priceSchema.nullable().optional(),
  // Процент — только для состава
  unit: z.enum(MeasurementUnit).exclude(["PERCENT"]).optional(),
  mediaType: z.enum(MediaType).optional(),
  emoji: emojiSchema,
  // Минуты от начала дня, оба поля вместе
  availableFrom: minuteSchema.nullable().optional(),
  availableUntil: minuteSchema.nullable().optional(),
  isActive: z.boolean().optional(),
  isEnabled: z.boolean().optional(),
  // Без позиции товар встаёт последним
  position: positionSchema.optional(),
  // Первое фото главное
  pictureIds: idSetSchema(PICTURES_MAX).optional(),
  attributes: uniqueListSchema(productAttributeSchema, "attributeId", ATTRIBUTES_MAX).optional(),
  variants: variantListSchema(productVariantSchema).optional(),
  components: uniqueListSchema(productComponentSchema, "componentId", COMPONENTS_MAX).optional(),
  modifiers: uniqueListSchema(productModifierSchema, "modifierId", MODIFIERS_MAX).optional(),
  labelIds: idSetSchema(LABELS_MAX).optional(),
  recommendationIds: idSetSchema(RECOMMENDATIONS_MAX).optional(),
  bundleGroups: bundleGroupListSchema(bundleGroupSchema).optional(),
});

export class CreateProductDto extends createZodDto(createProductSchema) {}

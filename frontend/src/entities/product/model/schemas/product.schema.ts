import { z } from "zod";
import { categoryPathSchema } from "@/entities/category/@x/product";
import { labelOptionSchema } from "@/entities/label/@x/product";
import { mediaSchema, mediaTypeSchema } from "@/entities/media/@x/product";
import { cursorPageSchema, type CursorPage } from "@/shared/api/schemas";
import { localizedMask, localizedShape } from "@/shared/lib/localized";
import { localizedTextShape, recordShape } from "@/shared/lib/schemas";
import { visibilityCountsSchema, visibilitySchema } from "@/shared/lib/visibility";

export const productUnitSchema = z.enum(["PIECE", "GRAM", "KILOGRAM", "MILLILITER", "LITER", "METER"]);

export type ProductUnit = z.infer<typeof productUnitSchema>;

// В чём указано количество компонента; процент бывает только у него: «хлопок 95%»
export const componentUnitSchema = z.enum([...productUnitSchema.options, "PERCENT"]);

export type ComponentUnit = z.infer<typeof componentUnitSchema>;

// SIMPLE — обычный товар, BUNDLE — набор из других товаров
export const productTypeSchema = z.enum(["SIMPLE", "BUNDLE"]);

export type ProductType = z.infer<typeof productTypeSchema>;

const productFields = {
  ...recordShape,
  type: productTypeSchema,
  slug: z.string(),
  // Артикул
  sku: z.string().nullable(),
  categoryId: z.string(),
  category: categoryPathSchema,
  ...localizedTextShape,
  // В тенге за одну единицу, null — цена по запросу
  price: z.number().int().nullable(),
  unit: productUnitSchema,
  mediaType: mediaTypeSchema,
  emoji: z.string().nullable(),
  // Минуты от начала дня, null — доступен весь день
  availableFrom: z.number().int().nullable(),
  availableUntil: z.number().int().nullable(),
  // isActive — есть ли в наличии
  ...visibilitySchema.shape,
  position: z.number().int(),
};

// Строка списка: главное фото вместо галереи
export const productListItemSchema = z.object({
  ...productFields,
  picture: mediaSchema.nullable(),
  variantsCount: z.number().int(),
  // Только показанные покупателям
  labels: z.array(labelOptionSchema.omit({ isEnabled: true })),
  // Цена, как на сайте: с учётом разновидностей и акций
  offer: z.object({
    price: z.number().int().nullable(),
    // По самой выгодной из идущих акций, null — скидки нет
    sale: z.object({ price: z.number().int() }).nullable(),
    // «От»: у разновидностей цены разные
    isPriceFrom: z.boolean(),
  }),
});

export type ProductListItem = z.infer<typeof productListItemSchema>;

export const productPageSchema = cursorPageSchema(productListItemSchema);

export type ProductPage = CursorPage<ProductListItem>;

// Товар в других записях: в акции, рекомендациях, наборе
export const productRefSchema = productListItemSchema.pick({
  id: true,
  ...localizedMask("name"),
  price: true,
  unit: true,
  mediaType: true,
  emoji: true,
  isActive: true,
  isEnabled: true,
  picture: true,
});

export type ProductRef = z.infer<typeof productRefSchema>;

const refSchema = z.object({ id: z.string() });

const namedRefSchema = refSchema.extend(localizedShape("name", z.string()));

// Одно место в наборе: один товар входит всегда, из нескольких покупатель выбирает
const bundleGroupSchema = z.object({
  id: z.string(),
  ...localizedShape("name", z.string().nullable()),
  quantity: z.number().int(),
  // price — доплата к цене набора
  options: z.array(z.object({ product: productRefSchema, price: z.number().int() })),
});

// Характеристика товара: значения, число или «да или нет», смотря какого типа атрибут
const productAttributeSchema = z.object({
  attribute: refSchema,
  values: z.array(refSchema),
  number: z.number().nullable(),
  boolean: z.boolean().nullable(),
});

// То, что выбирает покупатель: «чёрный, S»
const productVariantSchema = z.object({
  id: z.string(),
  sku: z.string().nullable(),
  // null — цена товара
  price: z.number().int().nullable(),
  // Фото из галереи товара
  pictureId: z.string().nullable(),
  ...visibilitySchema.shape,
  values: z.array(refSchema.extend({ attributeId: z.string() })),
});

export const productSchema = z.object({
  ...productFields,
  // Первое фото главное
  pictures: z.array(mediaSchema),
  attributes: z.array(productAttributeSchema),
  variants: z.array(productVariantSchema),
  // Состав
  components: z.array(
    z.object({
      component: refSchema,
      // Вместе с единицей или без неё
      amount: z.number().nullable(),
      unit: componentUnitSchema.nullable(),
      // Покупатель может попросить без него
      isRemovable: z.boolean(),
    }),
  ),
  modifiers: z.array(
    z.object({
      modifier: refSchema,
      // Что в составе заменяет выбор, null — ничего
      replacedComponentId: z.string().nullable(),
    }),
  ),
  labels: z.array(refSchema),
  // Выбирают в форме акции
  promotions: z.array(namedRefSchema),
  // Что предложить вместе с товаром
  recommendations: z.array(productRefSchema),
  // Что входит в набор
  bundleGroups: z.array(bundleGroupSchema),
  // В какие наборы входит сам товар
  bundles: z.array(namedRefSchema),
});

export type Product = z.infer<typeof productSchema>;

// Статистика по всем товарам, без учёта фильтров
export const productMetricsSchema = z.object({
  total: z.number().int(),
  status: visibilityCountsSchema,
  withoutPrice: z.number().int(),
});

export type ProductMetrics = z.infer<typeof productMetricsSchema>;

// Тело запроса на создание и изменение. Списки уходят целиком, порядок в списке — позиция
const productInputSchema = productSchema
  .pick({
    slug: true,
    sku: true,
    categoryId: true,
    ...localizedMask("name"),
    ...localizedMask("description"),
    price: true,
    unit: true,
    mediaType: true,
    emoji: true,
    availableFrom: true,
    availableUntil: true,
    isActive: true,
    isEnabled: true,
    position: true,
  })
  .extend({
    // Только при создании: потом вид не меняется
    type: productTypeSchema.optional(),
    pictureIds: z.array(z.string()),
    attributes: z.array(
      productAttributeSchema
        .pick({ number: true, boolean: true })
        .extend({ attributeId: z.string(), valueIds: z.array(z.string()) }),
    ),
    // Разновидность без id сервер добавит
    variants: z.array(
      productVariantSchema.omit({ values: true }).partial({ id: true }).extend({ valueIds: z.array(z.string()) }),
    ),
    components: z.array(
      productSchema.shape.components.element.omit({ component: true }).extend({ componentId: z.string() }),
    ),
    modifiers: z.array(
      productSchema.shape.modifiers.element.omit({ modifier: true }).extend({ modifierId: z.string() }),
    ),
    labelIds: z.array(z.string()),
    recommendationIds: z.array(z.string()),
    // Место без id сервер добавит
    bundleGroups: z.array(
      bundleGroupSchema
        .partial({ id: true })
        .extend({ options: z.array(z.object({ productId: z.string(), price: z.number().int() })) }),
    ),
  });

export type ProductInput = z.infer<typeof productInputSchema>;

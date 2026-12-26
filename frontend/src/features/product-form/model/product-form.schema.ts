import { z } from "zod";
import type { AttributeOption } from "@/entities/attribute";
import { APPEARANCE_RULE_MESSAGES, mediaSchema, mediaTypeSchema } from "@/entities/media";
import {
  componentUnitSchema,
  productRefSchema,
  productTypeSchema,
  productUnitSchema,
  type Product,
  type ProductInput,
} from "@/entities/product";
import { LANG_LABEL, type Lang } from "@/shared/config/langs";
import { INCOMPLETE_DATE } from "@/shared/lib/date-input";
import { fromDecimalInput, isDecimal, toDecimalInput } from "@/shared/lib/decimal-input";
import { localizedFields, localizedShape, missingLangs, nameWithNote } from "@/shared/lib/localized";
import { RULE_MESSAGES, descriptionRule, nameRule, positionRule, slugRule } from "@/shared/lib/schemas";
import { fromTimeInput, toTimeInput } from "@/shared/lib/time-input";

// Те же границы проверяет сервер
const SKU_MAX = 50;
const PRICE_DIGITS_MAX = 9;
const PICTURES_MAX = 50;
const COMPONENTS_MAX = 100;
const MODIFIERS_MAX = 50;
const RECOMMENDATIONS_MAX = 50;
const BUNDLE_GROUPS_MAX = 20;
const BUNDLE_OPTIONS_MAX = 50;
const BUNDLE_QUANTITY_MAX = 99;
export const LABELS_MAX = 20;
export const VARIANTS_MAX = 200;
export const SELECTABLE_ATTRIBUTES_MAX = 5;

export const PRODUCT_RULE_MESSAGES = {
  category: "выберите категорию",
  sku: `не длиннее ${SKU_MAX} символов`,
  price: `целое число, не длиннее ${PRICE_DIGITS_MAX} цифр`,
  pictures: `не больше ${PICTURES_MAX} фото`,
  number: "введите число, например 1,5",
  tooManyVariants: `не больше ${VARIANTS_MAX}`,
  variantSku: `артикул разновидности не длиннее ${SKU_MAX} символов`,
  repeatedSku: "артикул повторяется",
  variantPrice: `цена разновидности не длиннее ${PRICE_DIGITS_MAX} цифр`,
  components: `не больше ${COMPONENTS_MAX}`,
  amount: "количество: число больше нуля",
  modifiers: `не больше ${MODIFIERS_MAX}`,
  labels: `не больше ${LABELS_MAX}`,
  recommendations: `не больше ${RECOMMENDATIONS_MAX}`,
  incompleteTime: "укажите часы и минуты",
  hoursPair: "укажите и начало, и конец",
  sameHours: "должно отличаться от начала",
  noBundleGroups: "добавьте хотя бы один товар",
  bundleGroups: `не больше ${BUNDLE_GROUPS_MAX} мест`,
  bundleOptions: `на одно место не больше ${BUNDLE_OPTIONS_MAX} товаров`,
  quantity: `количество: целое число от 1 до ${BUNDLE_QUANTITY_MAX}`,
  surcharge: `доплата не длиннее ${PRICE_DIGITS_MAX} цифр`,
} as const;

// Атрибут товара; заполнено одно поле, какое именно, решает его тип
const attributeSchema = z.object({
  valueIds: z.array(z.string()),
  // Строка, а не число: дробную часть вводят через запятую
  number: z.string(),
  boolean: z.boolean().nullable(),
  // Покупатель сам выбирает одно из значений: из них собираются разновидности
  isSelectable: z.boolean(),
});

export type AttributeFormValues = z.infer<typeof attributeSchema>;

export type AttributesFormValues = Record<string, AttributeFormValues>;

export const EMPTY_ATTRIBUTE: AttributeFormValues = { valueIds: [], number: "", boolean: null, isSelectable: false };

const variantSchema = z.object({
  // null — разновидность ещё не сохранена
  id: z.string().nullable(),
  valueIds: z.array(z.string()),
  sku: z.string().trim().max(SKU_MAX, PRODUCT_RULE_MESSAGES.variantSku),
  // Только цифры, пусто — цена товара
  price: z.string().max(PRICE_DIGITS_MAX, PRODUCT_RULE_MESSAGES.variantPrice),
  pictureId: z.string().nullable(),
  isActive: z.boolean(),
  isEnabled: z.boolean(),
});

export type VariantFormValues = z.infer<typeof variantSchema>;

const isAmountValid = (amount: string) =>
  amount.trim() === "" || (isDecimal(amount) && (fromDecimalInput(amount) ?? 0) > 0);

const componentSchema = z.object({
  componentId: z.string(),
  // Пусто — без количества
  amount: z.string().refine(isAmountValid, PRODUCT_RULE_MESSAGES.amount),
  unit: componentUnitSchema,
  isRemovable: z.boolean(),
});

export type ComponentFormValues = z.infer<typeof componentSchema>;

const modifierSchema = z.object({
  modifierId: z.string(),
  // Что в составе заменяет выбор, null — ничего
  replacedComponentId: z.string().nullable(),
});

export type ModifierFormValues = z.infer<typeof modifierSchema>;

const bundleOptionSchema = z.object({
  product: productRefSchema,
  // Только цифры, пусто — без доплаты
  price: z.string().max(PRICE_DIGITS_MAX, PRODUCT_RULE_MESSAGES.surcharge),
});

const isQuantityValid = (quantity: string) => Number(quantity) >= 1 && Number(quantity) <= BUNDLE_QUANTITY_MAX;

// Место в наборе: один товар входит всегда, из нескольких покупатель выбирает
const bundleGroupSchema = z.object({
  // null — место ещё не сохранено
  id: z.string().nullable(),
  // Постоянный ключ строки: у нового места id ещё нет, а порядок меняется
  key: z.string(),
  ...localizedShape("name", nameRule),
  // Только цифры
  quantity: z.string().refine(isQuantityValid, PRODUCT_RULE_MESSAGES.quantity),
  options: z.array(bundleOptionSchema).max(BUNDLE_OPTIONS_MAX, PRODUCT_RULE_MESSAGES.bundleOptions),
});

export type BundleGroupFormValues = z.infer<typeof bundleGroupSchema>;

const timeRule = z.string().refine((value) => value !== INCOMPLETE_DATE, PRODUCT_RULE_MESSAGES.incompleteTime);

// У большинства составов количество в граммах
const DEFAULT_COMPONENT_UNIT = "GRAM";

// Единица — как у строки выше: обычно весь состав в одной
export const createComponent = (componentId: string, previous: ComponentFormValues | undefined): ComponentFormValues => ({
  componentId,
  amount: "",
  unit: previous?.unit ?? DEFAULT_COMPONENT_UNIT,
  isRemovable: false,
});

const formShape = z.object({
  type: productTypeSchema,
  // Пустая строка — ещё не выбрана
  categoryId: z.string().min(1, PRODUCT_RULE_MESSAGES.category),
  slug: slugRule,
  // true, пока адрес не меняли вручную: тогда он собирается из русского названия
  slugAuto: z.boolean(),
  sku: z.string().trim().max(SKU_MAX, PRODUCT_RULE_MESSAGES.sku),
  ...localizedShape("name", nameRule),
  ...localizedShape("description", descriptionRule),
  position: positionRule,
  mediaType: mediaTypeSchema,
  // Важен, только если выбран вместо фото
  emoji: z.string(),
  // Первое фото главное
  pictures: z.array(mediaSchema).max(PICTURES_MAX, PRODUCT_RULE_MESSAGES.pictures),
  // Только цифры, пусто — цена по запросу
  price: z.string().max(PRICE_DIGITS_MAX, PRODUCT_RULE_MESSAGES.price),
  unit: productUnitSchema,
  // По id атрибута, здесь все: и пустые, и те, которых нет в выбранной категории
  attributes: z.record(z.string(), attributeSchema),
  variants: z.array(variantSchema).max(VARIANTS_MAX, PRODUCT_RULE_MESSAGES.tooManyVariants),
  components: z.array(componentSchema).max(COMPONENTS_MAX, PRODUCT_RULE_MESSAGES.components),
  modifiers: z.array(modifierSchema).max(MODIFIERS_MAX, PRODUCT_RULE_MESSAGES.modifiers),
  labelIds: z.array(z.string()).max(LABELS_MAX, PRODUCT_RULE_MESSAGES.labels),
  recommendations: z.array(productRefSchema).max(RECOMMENDATIONS_MAX, PRODUCT_RULE_MESSAGES.recommendations),
  bundleGroups: z.array(bundleGroupSchema).max(BUNDLE_GROUPS_MAX, PRODUCT_RULE_MESSAGES.bundleGroups),
  // «08:00», оба пусты — доступен весь день
  availableFrom: timeRule,
  availableUntil: timeRule,
  isActive: z.boolean(),
  isEnabled: z.boolean(),
});

export type ProductFormValues = z.infer<typeof formShape>;

// Атрибуты выбранной категории
export type GetAvailable = (categoryId: string) => AttributeOption[];

// Каких часов не хватает или что в них не так
const getHoursIssue = ({
  availableFrom,
  availableUntil,
}: ProductFormValues): { field: "availableFrom" | "availableUntil"; message: string } | undefined => {
  if (!availableFrom && !availableUntil) return undefined;
  if (!availableFrom) return { field: "availableFrom", message: PRODUCT_RULE_MESSAGES.hoursPair };
  if (!availableUntil) return { field: "availableUntil", message: PRODUCT_RULE_MESSAGES.hoursPair };
  return availableFrom === availableUntil && availableFrom !== INCOMPLETE_DATE
    ? { field: "availableUntil", message: PRODUCT_RULE_MESSAGES.sameHours }
    : undefined;
};

// requiredLangs — включённые на сайте языки: на них название обязательно, на остальных может быть пустым.
// У места в наборе обязательно только название на defaultLang, и только если есть выбор
export const createProductFormSchema = (
  requiredLangs: readonly Lang[],
  defaultLang: Lang,
  getAvailable: GetAvailable,
) =>
  formShape.superRefine((values, ctx) => {
    const addIssue = (path: (string | number)[], message: string) => ctx.addIssue({ code: "custom", path, message });

    for (const lang of missingLangs(values, "name", requiredLangs)) {
      addIssue([`name${lang}`], RULE_MESSAGES.nameRequired);
    }

    if (values.mediaType === "EMOJI" && !values.emoji.trim()) addIssue(["emoji"], APPEARANCE_RULE_MESSAGES.emoji);

    const hoursIssue = getHoursIssue(values);
    if (hoursIssue) addIssue([hoursIssue.field], hoursIssue.message);

    if (values.type === "BUNDLE" && values.bundleGroups.length === 0) {
      addIssue(["bundleGroups"], PRODUCT_RULE_MESSAGES.noBundleGroups);
    }
    values.bundleGroups.forEach((group, index) => {
      if (group.options.length < 2 || missingLangs(group, "name", [defaultLang]).length === 0) return;
      addIssue(
        ["bundleGroups", index, `name${defaultLang}`],
        `место ${index + 1}, название ${LANG_LABEL[defaultLang]}: ${RULE_MESSAGES.nameRequired}`,
      );
    });

    // Атрибуты другой категории не проверяем: их не видно и они не отправляются
    for (const attribute of getAvailable(values.categoryId)) {
      const number = values.attributes[attribute.id]?.number.trim();
      if (number && !isDecimal(number)) {
        addIssue(["attributes", attribute.id], `${nameWithNote(attribute)}: ${PRODUCT_RULE_MESSAGES.number}`);
      }
    }

    const usedSkus = new Set([values.sku.trim()]);
    values.variants.forEach(({ sku }, index) => {
      const text = sku.trim();
      if (text && usedSkus.has(text)) addIssue(["variants", index, "sku"], `${PRODUCT_RULE_MESSAGES.repeatedSku}: ${text}`);
      usedSkus.add(text);
    });
  });

const toAttributesFormValues = (attributes: AttributeOption[], product: Product | undefined): AttributesFormValues => {
  if (!product) return Object.fromEntries(attributes.map(({ id }) => [id, EMPTY_ATTRIBUTE]));

  const variantValues = product.variants.flatMap(({ values }) => values);
  const selectableIds = new Set(variantValues.map(({ attributeId }) => attributeId));
  const usedValueIds = new Set(
    [...product.attributes.flatMap(({ values }) => values), ...variantValues].map(({ id }) => id),
  );

  return Object.fromEntries(
    attributes.map(({ id, values }) => {
      const saved = product.attributes.find(({ attribute }) => attribute.id === id);
      return [
        id,
        {
          valueIds: values.map((value) => value.id).filter((valueId) => usedValueIds.has(valueId)),
          number: toDecimalInput(saved?.number ?? null),
          boolean: saved?.boolean ?? null,
          isSelectable: selectableIds.has(id),
        },
      ];
    }),
  );
};

// С чего начинается новый товар
export type ProductDefaults = {
  position: number;
  // Пустая — категорию выберут в форме
  categoryId: string;
};

export const toFormValues = (
  product: Product | undefined,
  defaults: ProductDefaults,
  attributes: AttributeOption[],
): ProductFormValues =>
  product
    ? {
        type: product.type,
        categoryId: product.categoryId,
        slug: product.slug,
        slugAuto: false,
        sku: product.sku ?? "",
        ...localizedFields("name", (key) => product[key]),
        ...localizedFields("description", (key) => product[key] ?? ""),
        position: product.position,
        mediaType: product.mediaType,
        emoji: product.emoji ?? "",
        pictures: product.pictures,
        price: product.price === null ? "" : String(product.price),
        unit: product.unit,
        attributes: toAttributesFormValues(attributes, product),
        variants: product.variants.map(({ values, sku, price, ...variant }) => ({
          id: variant.id,
          valueIds: values.map(({ id }) => id),
          sku: sku ?? "",
          price: price === null ? "" : String(price),
          pictureId: variant.pictureId,
          isActive: variant.isActive,
          isEnabled: variant.isEnabled,
        })),
        components: product.components.map(({ component, amount, unit, isRemovable }) => ({
          componentId: component.id,
          amount: toDecimalInput(amount),
          unit: unit ?? DEFAULT_COMPONENT_UNIT,
          isRemovable,
        })),
        modifiers: product.modifiers.map(({ modifier, replacedComponentId }) => ({
          modifierId: modifier.id,
          replacedComponentId,
        })),
        labelIds: product.labels.map(({ id }) => id),
        recommendations: product.recommendations,
        bundleGroups: product.bundleGroups.map(({ id, quantity, options, ...group }) => ({
          id,
          key: id,
          ...localizedFields("name", (key) => group[key] ?? ""),
          quantity: String(quantity),
          options: options.map((option) => ({ ...option, price: option.price === 0 ? "" : String(option.price) })),
        })),
        availableFrom: toTimeInput(product.availableFrom),
        availableUntil: toTimeInput(product.availableUntil),
        isActive: product.isActive,
        isEnabled: product.isEnabled,
      }
    : {
        type: "SIMPLE",
        categoryId: defaults.categoryId,
        slug: "",
        slugAuto: true,
        sku: "",
        ...localizedFields("name", () => ""),
        ...localizedFields("description", () => ""),
        position: defaults.position,
        mediaType: "PICTURE",
        emoji: "",
        pictures: [],
        price: "",
        unit: "PIECE",
        attributes: toAttributesFormValues(attributes, product),
        variants: [],
        components: [],
        modifiers: [],
        labelIds: [],
        recommendations: [],
        bundleGroups: [],
        availableFrom: "",
        availableUntil: "",
        isActive: true,
        isEnabled: true,
      };

export const toPrice = (price: string) => (price === "" ? null : Number(price));

export const isAttributeFilled = ({ valueIds, number, boolean }: AttributeFormValues) =>
  valueIds.length > 0 || number.trim() !== "" || boolean !== null;

// Пустые описание и артикул сервер хранит как null.
// available — атрибуты выбранной категории: остальные сервер не примет
export const toProductInput = (
  {
    pictures,
    attributes,
    variants,
    components,
    recommendations,
    bundleGroups,
    slugAuto: _slugAuto,
    ...values
  }: ProductFormValues,
  available: AttributeOption[],
): ProductInput => ({
  ...values,
  slug: values.slug.trim(),
  sku: values.sku.trim(),
  ...localizedFields("name", (key) => values[key].trim()),
  ...localizedFields("description", (key) => values[key].trim()),
  price: toPrice(values.price),
  emoji: values.mediaType === "EMOJI" ? values.emoji.trim() : null,
  pictureIds: pictures.map((picture) => picture.id),
  availableFrom: fromTimeInput(values.availableFrom),
  availableUntil: fromTimeInput(values.availableUntil),
  recommendationIds: recommendations.map((product) => product.id),
  bundleGroups: bundleGroups.map(({ id, key: _key, quantity, options, ...group }) => ({
    id: id ?? undefined,
    // Без выбора название и доплата не нужны, хотя в форме могли остаться
    ...localizedFields("name", (key) => (options.length > 1 ? group[key].trim() : "")),
    quantity: Number(quantity),
    options: options.map(({ product, price }) => ({
      productId: product.id,
      price: options.length > 1 ? Number(price) : 0,
    })),
  })),
  attributes: available.flatMap(({ id }) => {
    const attribute = attributes[id] ?? EMPTY_ATTRIBUTE;
    // Значения, которые выбирает покупатель, уходят в разновидностях
    if (attribute.isSelectable || !isAttributeFilled(attribute)) return [];
    const { valueIds, number, boolean } = attribute;
    return [{ attributeId: id, valueIds, number: fromDecimalInput(number), boolean }];
  }),
  variants: variants.map(({ id, sku, price, pictureId, ...variant }) => ({
    ...variant,
    id: id ?? undefined,
    sku: sku.trim(),
    price: toPrice(price),
    // Фото могли убрать из галереи уже после выбора
    pictureId: pictures.some((picture) => picture.id === pictureId) ? pictureId : null,
  })),
  components: components.map(({ amount, unit, ...component }) => ({
    ...component,
    amount: fromDecimalInput(amount),
    // Единица без количества ничего не значит
    unit: amount.trim() === "" ? null : unit,
  })),
});

import type { z } from "zod";
import { idSchema } from "@/shared/dto";
import { cursorQuerySchema, sortQueryShape } from "@/shared/pagination";
import { booleanFlagSchema, createZodDto, searchSchema } from "@/shared/zod";

export const PRODUCT_SORT_FIELDS = ["position", "name", "price", "createdAt", "updatedAt"] as const;

export type ProductSortField = (typeof PRODUCT_SORT_FIELDS)[number];

export const productListQuerySchema = cursorQuerySchema.extend({
  search: searchSchema,
  ...sortQueryShape(PRODUCT_SORT_FIELDS, "position"),
  // Вместе с товарами подкатегорий
  categoryId: idSchema.optional(),
  isActive: booleanFlagSchema.optional(),
  isEnabled: booleanFlagSchema.optional(),
});

export type ProductListQuery = z.infer<typeof productListQuerySchema>;

export class ProductListQueryDto extends createZodDto(productListQuerySchema) {}

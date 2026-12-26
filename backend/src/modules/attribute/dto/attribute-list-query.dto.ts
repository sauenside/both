import { z } from "zod";
import { AttributeType } from "@/shared/database";
import { cursorQuerySchema, sortQueryShape } from "@/shared/pagination";
import { booleanFlagSchema, createZodDto, searchSchema } from "@/shared/zod";

export const ATTRIBUTE_SORT_FIELDS = ["position", "name", "createdAt", "updatedAt"] as const;

export type AttributeSortField = (typeof ATTRIBUTE_SORT_FIELDS)[number];

export const attributeListQuerySchema = cursorQuerySchema.extend({
  search: searchSchema,
  ...sortQueryShape(ATTRIBUTE_SORT_FIELDS, "position"),
  type: z.enum(AttributeType).optional(),
  isEnabled: booleanFlagSchema.optional(),
  isFilterable: booleanFlagSchema.optional(),
});

export type AttributeListQuery = z.infer<typeof attributeListQuerySchema>;

export class AttributeListQueryDto extends createZodDto(attributeListQuerySchema) {}

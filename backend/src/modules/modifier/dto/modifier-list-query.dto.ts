import type { z } from "zod";
import { cursorQuerySchema, sortQueryShape } from "@/shared/pagination";
import { booleanFlagSchema, createZodDto, searchSchema } from "@/shared/zod";

export const MODIFIER_SORT_FIELDS = ["position", "name", "createdAt", "updatedAt"] as const;

export type ModifierSortField = (typeof MODIFIER_SORT_FIELDS)[number];

export const modifierListQuerySchema = cursorQuerySchema.extend({
  search: searchSchema,
  ...sortQueryShape(MODIFIER_SORT_FIELDS, "position"),
  isActive: booleanFlagSchema.optional(),
  isEnabled: booleanFlagSchema.optional(),
  isRequired: booleanFlagSchema.optional(),
});

export type ModifierListQuery = z.infer<typeof modifierListQuerySchema>;

export class ModifierListQueryDto extends createZodDto(modifierListQuerySchema) {}

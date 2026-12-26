import type { z } from "zod";
import { cursorQuerySchema, sortQueryShape } from "@/shared/pagination";
import { booleanFlagSchema, createZodDto, searchSchema } from "@/shared/zod";

export const COMPONENT_SORT_FIELDS = ["position", "name", "createdAt", "updatedAt"] as const;

export type ComponentSortField = (typeof COMPONENT_SORT_FIELDS)[number];

export const componentListQuerySchema = cursorQuerySchema.extend({
  search: searchSchema,
  ...sortQueryShape(COMPONENT_SORT_FIELDS, "position"),
  isEnabled: booleanFlagSchema.optional(),
  isAllergen: booleanFlagSchema.optional(),
});

export type ComponentListQuery = z.infer<typeof componentListQuerySchema>;

export class ComponentListQueryDto extends createZodDto(componentListQuerySchema) {}

import type { z } from "zod";
import { cursorQuerySchema, sortQueryShape } from "@/shared/pagination";
import { booleanFlagSchema, createZodDto, searchSchema } from "@/shared/zod";

export const LABEL_SORT_FIELDS = ["position", "name", "createdAt", "updatedAt"] as const;

export type LabelSortField = (typeof LABEL_SORT_FIELDS)[number];

export const labelListQuerySchema = cursorQuerySchema.extend({
  search: searchSchema,
  ...sortQueryShape(LABEL_SORT_FIELDS, "position"),
  isEnabled: booleanFlagSchema.optional(),
});

export type LabelListQuery = z.infer<typeof labelListQuerySchema>;

export class LabelListQueryDto extends createZodDto(labelListQuerySchema) {}

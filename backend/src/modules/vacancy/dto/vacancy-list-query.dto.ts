import { z } from "zod";
import { EmploymentType } from "@/shared/database";
import { cursorQuerySchema, sortQueryShape } from "@/shared/pagination";
import { booleanFlagSchema, createZodDto, searchSchema } from "@/shared/zod";

export const VACANCY_SORT_FIELDS = ["position", "name", "createdAt", "updatedAt"] as const;

export type VacancySortField = (typeof VACANCY_SORT_FIELDS)[number];

export const vacancyListQuerySchema = cursorQuerySchema.extend({
  search: searchSchema,
  ...sortQueryShape(VACANCY_SORT_FIELDS, "position"),
  isEnabled: booleanFlagSchema.optional(),
  employmentType: z.enum(EmploymentType).optional(),
});

export type VacancyListQuery = z.infer<typeof vacancyListQuerySchema>;

export class VacancyListQueryDto extends createZodDto(vacancyListQuerySchema) {}

import { createZodDto, requireAnyField } from "@/shared/zod";
import { createVacancySchema } from "./create-vacancy.dto";

export const updateVacancySchema = requireAnyField(createVacancySchema.partial());

export class UpdateVacancyDto extends createZodDto(updateVacancySchema) {}

import { createZodDto, requireAnyField } from "@/shared/zod";
import { createComponentSchema } from "./create-component.dto";

export const updateComponentSchema = requireAnyField(createComponentSchema.partial());

export class UpdateComponentDto extends createZodDto(updateComponentSchema) {}

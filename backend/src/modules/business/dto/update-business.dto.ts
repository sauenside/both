import { createZodDto, requireAnyField } from "@/shared/zod";
import { createBusinessSchema } from "./create-business.dto";

export const updateBusinessSchema = requireAnyField(createBusinessSchema.partial());

export class UpdateBusinessDto extends createZodDto(updateBusinessSchema) {}

import { idSchema } from "@/shared/dto";
import { localeQuerySchema } from "@/shared/i18n";
import { createZodDto } from "@/shared/zod";

// Без категории — все атрибуты магазина
export const visibleAttributeQuerySchema = localeQuerySchema.extend({
  categoryId: idSchema.optional(),
});

export class VisibleAttributeQueryDto extends createZodDto(visibleAttributeQuerySchema) {}

import { z } from "zod";
import { SLUG_MAX_LENGTH, SLUG_PATTERN } from "../slug";

// Тексты правил полей. Их же показываем, когда то же поле отклоняет сервер — второй раз не пишем
export const RULE_MESSAGES = {
  nameRequired: "введите название",
  nameTooLong: "не длиннее 100 символов",
  descriptionTooLong: "не длиннее 1000 символов",
  noteTooLong: "не длиннее 100 символов",
  slugRequired: "введите адрес",
  slugTooLong: `не длиннее ${SLUG_MAX_LENGTH} символов`,
  slugPattern: "только латиница в нижнем регистре, цифры и дефис между словами",
  position: "целое число от 1",
  phoneRequired: "введите телефон",
  phone: "только цифры, пробелы, скобки и дефис, от 5 символов",
} as const;

// Правила полей формы; совпадают с проверками сервера

// Пустое допустимо: название обязательно только на включённых языках сайта, это проверяет форма
export const nameRule = z.string().trim().max(100, RULE_MESSAGES.nameTooLong);

export const descriptionRule = z.string().max(1000, RULE_MESSAGES.descriptionTooLong);

export const noteRule = z.string().max(100, RULE_MESSAGES.noteTooLong);

export const slugRule = z
  .string()
  .trim()
  .min(1, RULE_MESSAGES.slugRequired)
  .max(SLUG_MAX_LENGTH, RULE_MESSAGES.slugTooLong)
  .regex(SLUG_PATTERN, RULE_MESSAGES.slugPattern);

export const phoneRule = z
  .string()
  .trim()
  .min(1, RULE_MESSAGES.phoneRequired)
  .regex(/^\+?[\d\s()-]{5,25}$/, RULE_MESSAGES.phone);

// Пустое поле даёт NaN. Тип его пропускает, отклоняет refine: иначе форма не проверила бы остальные поля
export const positionRule = z
  .number()
  .or(z.nan())
  .refine((position) => Number.isInteger(position) && position >= 1, RULE_MESSAGES.position);

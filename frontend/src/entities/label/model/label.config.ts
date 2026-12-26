import type { ApiErrorMessages } from "@/shared/api/schemas";

type Forms = [one: string, few: string, many: string];

// Склонения для plural(): «1 метка», «2 метки», «5 меток»; винительный — «удалить 1 метку»
export const LABEL_NOUNS: { nominative: Forms; accusative: Forms } = {
  nominative: ["метка", "метки", "меток"],
  accusative: ["метку", "метки", "меток"],
};

export const LABEL_ERROR_MESSAGES: ApiErrorMessages = {
  LABEL_NOT_FOUND: "метка не найдена, возможно, её уже удалили",
};

import type { ApiErrorMessages } from "@/shared/api/schemas";

type Forms = [one: string, few: string, many: string];

// Где покупатель находит публикацию
export const POST_PLACES = ["listed", "unlisted"] as const;

export type PostPlace = (typeof POST_PLACES)[number];

export const POST_PLACE_LABEL: Record<PostPlace, string> = {
  listed: "в новостях",
  unlisted: "по ссылке",
};

// Склонения для plural(): «1 публикация», «2 публикации», «5 публикаций»
export const POST_NOUNS: { nominative: Forms; accusative: Forms } = {
  nominative: ["публикация", "публикации", "публикаций"],
  accusative: ["публикацию", "публикации", "публикаций"],
};

export const POST_NOT_FOUND_MESSAGE = "публикация не найдена, возможно, её уже удалили";

export const POST_SLUG_TAKEN_MESSAGE = "этот адрес уже занят другой публикацией";

export const POST_ERROR_MESSAGES: ApiErrorMessages = {
  POST_NOT_FOUND: POST_NOT_FOUND_MESSAGE,
  POST_SLUG_TAKEN: POST_SLUG_TAKEN_MESSAGE,
};

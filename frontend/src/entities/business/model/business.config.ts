import type { ApiErrorMessages } from "@/shared/api/schemas";
import type { LinkType, Weekday } from "./schemas";

type Forms = [one: string, few: string, many: string];

// Склонения для plural(): «1 филиал», «2 филиала», «5 филиалов»
export const BUSINESS_NOUNS: { nominative: Forms; accusative: Forms } = {
  nominative: ["филиал", "филиала", "филиалов"],
  accusative: ["филиал", "филиала", "филиалов"],
};

export const LINK_LABEL: Record<LinkType, string> = {
  INSTAGRAM: "Instagram",
  TELEGRAM: "Telegram",
  WHATSAPP: "WhatsApp",
  TIKTOK: "TikTok",
  YOUTUBE: "YouTube",
  FACEBOOK: "Facebook",
};

export const WEEKDAY_LABEL: Record<Weekday, string> = {
  MONDAY: "понедельник",
  TUESDAY: "вторник",
  WEDNESDAY: "среда",
  THURSDAY: "четверг",
  FRIDAY: "пятница",
  SATURDAY: "суббота",
  SUNDAY: "воскресенье",
};

export const BUSINESS_NOT_FOUND_MESSAGE = "филиал не найден, возможно, его уже удалили";

export const BUSINESS_DEFAULT_REQUIRED_MESSAGE = "сначала сделайте таким другой филиал";

export const BUSINESS_DEFAULT_HIDDEN_MESSAGE = "филиал по умолчанию скрыть нельзя";

export const BUSINESS_ERROR_MESSAGES: ApiErrorMessages = {
  BUSINESS_NOT_FOUND: BUSINESS_NOT_FOUND_MESSAGE,
  BUSINESS_DEFAULT_REQUIRED: BUSINESS_DEFAULT_REQUIRED_MESSAGE,
  BUSINESS_DEFAULT_HIDDEN: BUSINESS_DEFAULT_HIDDEN_MESSAGE,
  BUSINESS_DEFAULT_DELETED: "филиал по умолчанию удалить нельзя, сначала сделайте таким другой",
};

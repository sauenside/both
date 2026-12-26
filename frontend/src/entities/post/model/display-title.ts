import { TEXT_CASE } from "@/shared/config/text-case";
import { formatText } from "@/shared/lib/formatters";
import { pickLocalized } from "@/shared/lib/localized";
import type { Post } from "./schemas";

// Заголовок для панели: на русском, а если его нет, на первом заполненном языке
export const displayTitle = (post: Pick<Post, "titleRu" | "titleKk" | "titleEn">) =>
  formatText(pickLocalized(post, "title") ?? "без заголовка", TEXT_CASE.name);

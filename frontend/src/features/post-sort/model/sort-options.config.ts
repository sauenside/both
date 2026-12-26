import type { PostSortKey } from "@/entities/post";

export const SORT_OPTIONS: { value: PostSortKey; label: string }[] = [
  { value: "publishedAt", label: "дата публикации" },
  { value: "title", label: "заголовок" },
  { value: "updatedAt", label: "дата изменения" },
  { value: "createdAt", label: "дата создания" },
];

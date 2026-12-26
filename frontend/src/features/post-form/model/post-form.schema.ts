import { z } from "zod";
import { mediaSchema } from "@/entities/media";
import type { Post, PostInput } from "@/entities/post";
import type { Lang } from "@/shared/config/langs";
import { INCOMPLETE_DATE, fromDateInput, toDateInput } from "@/shared/lib/date-input";
import { localizedFields, localizedShape, missingLangs } from "@/shared/lib/localized";
import { slugRule } from "@/shared/lib/schemas";

// Те же границы проверяет сервер
const TITLE_MAX = 200;
const CONTENT_MAX = 20_000;
const PICTURES_MAX = 50;

export const POST_RULE_MESSAGES = {
  titleRequired: "введите заголовок",
  titleTooLong: `не длиннее ${TITLE_MAX} символов`,
  contentTooLong: "не длиннее 20 000 символов",
  date: "укажите дату и время полностью",
  pictures: `не больше ${PICTURES_MAX}`,
} as const;

const formShape = z.object({
  slug: slugRule,
  // true, пока адрес не меняли вручную: тогда он собирается из русского заголовка
  slugAuto: z.boolean(),
  ...localizedShape("title", z.string().trim().max(TITLE_MAX, POST_RULE_MESSAGES.titleTooLong)),
  ...localizedShape("content", z.string().max(CONTENT_MAX, POST_RULE_MESSAGES.contentTooLong)),
  pictures: z.array(mediaSchema).max(PICTURES_MAX, POST_RULE_MESSAGES.pictures),
  isListed: z.boolean(),
  // Местное время «2026-12-31T23:59»
  publishedAt: z.string().refine((value) => value !== "" && value !== INCOMPLETE_DATE, POST_RULE_MESSAGES.date),
  isEnabled: z.boolean(),
});

export type PostFormValues = z.infer<typeof formShape>;

// requiredLangs — включённые на сайте языки: на них заголовок обязателен, на остальных может быть пустым
export const createPostFormSchema = (requiredLangs: readonly Lang[]) =>
  formShape.superRefine((values, ctx) => {
    for (const lang of missingLangs(values, "title", requiredLangs)) {
      ctx.addIssue({ code: "custom", path: [`title${lang}`], message: POST_RULE_MESSAGES.titleRequired });
    }
  });

export const toFormValues = (post: Post | undefined): PostFormValues => ({
  slug: post?.slug ?? "",
  slugAuto: !post,
  ...localizedFields("title", (key) => post?.[key] ?? ""),
  ...localizedFields("content", (key) => post?.[key] ?? ""),
  pictures: post?.pictures ?? [],
  isListed: post?.isListed ?? true,
  publishedAt: toDateInput(post?.publishedAt ?? new Date().toISOString()),
  isEnabled: post?.isEnabled ?? true,
});

// Пустой текст сервер хранит как null; без даты форма не отправляется
export const toPostInput = ({ pictures, slugAuto: _slugAuto, ...values }: PostFormValues): PostInput => ({
  ...values,
  slug: values.slug.trim(),
  ...localizedFields("title", (key) => values[key].trim()),
  ...localizedFields("content", (key) => values[key].trim()),
  publishedAt: fromDateInput(values.publishedAt) as string,
  pictureIds: pictures.map(({ id }) => id),
});

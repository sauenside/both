import type { z } from "zod";
import { PANEL_LANG, LANGS, LANG_LABEL, type Lang } from "@/shared/config/langs";
import { TEXT_CASE } from "@/shared/config/text-case";
import { formatText } from "../formatters";

// Поле на каждый язык: name → nameRu, nameKk, nameEn
export type LocalizedKey<Base extends string> = `${Base}${Lang}`;

export const localizedKeys = <Base extends string>(base: Base) =>
  LANGS.map((lang) => `${base}${lang}` as LocalizedKey<Base>);

// Объект с полем на каждый язык: localizedFields("name", () => "") → { nameRu: "", nameKk: "", nameEn: "" }.
// Языки не перечисляются руками: новый язык в config/langs появится везде сам
export const localizedFields = <Base extends string, V>(base: Base, value: (key: LocalizedKey<Base>, lang: Lang) => V) =>
  Object.fromEntries(
    LANGS.map((lang) => {
      const key = `${base}${lang}` as LocalizedKey<Base>;
      return [key, value(key, lang)];
    }),
  ) as Record<LocalizedKey<Base>, V>;

// Схема zod на каждый язык: { ...localizedShape("name", schema) } → { nameRu, nameKk, nameEn }
export const localizedShape = <Base extends string, S extends z.ZodType>(base: Base, schema: S) =>
  localizedFields(base, () => schema);

// Маска для zod .pick(): { ...localizedMask("name") } → { nameRu: true, nameKk: true, nameEn: true }
export const localizedMask = <Base extends string>(base: Base) => localizedFields(base, () => true as const);

// Подпись поля на каждом языке: { nameRu: «название русский», nameKk: «название қазақша», … }
export const localizedLabels = <Base extends string>(base: Base, label: string) =>
  localizedFields(base, (_, lang) => `${label} ${LANG_LABEL[lang]}`);

type Localized<Base extends string> = Partial<Record<LocalizedKey<Base>, string | null>>;

// Значение на нужном языке как есть; если его нет — на первом заполненном
export const pickLocalized = <Base extends string>(record: Localized<Base>, base: Base, lang: Lang = PANEL_LANG) =>
  [lang, ...LANGS].map((other) => record[`${base}${other}` as LocalizedKey<Base>]?.trim()).find(Boolean);

// Название записи для панели. Регистр — TEXT_CASE.name
export const displayName = (record: Localized<"name">, lang: Lang = PANEL_LANG) =>
  formatText(pickLocalized(record, "name", lang) ?? "без названия", TEXT_CASE.name);

// Название с заметкой для себя: «размер, для обуви» отличается от «размер, для одежды»
export const nameWithNote = (record: Localized<"name"> & { note: string | null }) =>
  [displayName(record), record.note].filter(Boolean).join(", ");

// Всё, по чему запись находят в меню: названия на всех языках и заметка
export const searchText = (record: Localized<"name"> & { note?: string | null }) =>
  [...localizedKeys("name").map((key) => record[key]), record.note].filter(Boolean).join("\n");

// Где используется запись: «Обувь, Одежда» или «нигде»
export const usageLabel = (records: Localized<"name">[]) =>
  records.map((record) => displayName(record)).join(", ") || formatText("нигде", TEXT_CASE.label);

// Языки, на которых поле не заполнено; langs — среди каких языков искать, например только включённых на сайте
export const missingLangs = <Base extends string>(
  values: Localized<Base>,
  base: Base,
  langs: readonly Lang[] = LANGS,
) => langs.filter((lang) => !values[`${base}${lang}` as LocalizedKey<Base>]?.trim());

// Языки, на которых значение записи уже есть у одной из записей выше неё, без учёта регистра и лишних пробелов
export const repeatedLangs = <Base extends string>(
  records: readonly Record<LocalizedKey<Base>, string>[],
  index: number,
  base: Base,
  langs: readonly Lang[],
) =>
  langs.filter((lang) => {
    const [value, ...others] = [records[index], ...records.slice(0, index)].map((record) =>
      record[`${base}${lang}` as LocalizedKey<Base>].trim().replace(/\s+/g, " ").toLowerCase(),
    );
    return value !== "" && others.includes(value);
  });

// Языки каталога. Один список на всё: код языка и окончание полей API
export const LOCALES = ["ru", "kk", "en"] as const;

// Код языка: ru, kk, en
export type Locale = (typeof LOCALES)[number];

// Окончание полей API: nameRu, nameKk, nameEn — выводится из кода, а не пишется второй раз
export type Lang = Capitalize<Locale>;

export const toLang = (locale: Locale) => (locale.charAt(0).toUpperCase() + locale.slice(1)) as Lang;

export const LANGS: readonly Lang[] = LOCALES.map(toLang);

// Язык панели: с него открывается форма, на нём подписи записей; из русского названия собирается slug
export const PANEL_LANG: Lang = "Ru";

// Название языка на нём самом
export const LANG_LABEL: Record<Lang, string> = {
  Ru: "русский",
  Kk: "қазақша",
  En: "english",
};

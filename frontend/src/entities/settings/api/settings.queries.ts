import { useQuery } from "@tanstack/react-query";
import { LANGS, PANEL_LANG, toLang } from "@/shared/config/langs";
import { settingsApi } from "./settings.api";
import { settingsKeys } from "./settings.keys";

export const useSettings = () =>
  useQuery({
    queryKey: settingsKeys.all,
    queryFn: settingsApi.get,
  });

// Включённые языки в порядке LANGS; пока настройки грузятся — все, чтобы ничего не пропустить
export const useEnabledLangs = () => {
  const { data } = useSettings();
  if (!data) return LANGS;
  const enabled = data.enabledLocales.map(toLang);
  return LANGS.filter((lang) => enabled.includes(lang));
};

// Язык, на котором сайт открывается; пока настройки грузятся — язык панели
export const useDefaultLang = () => {
  const { data } = useSettings();
  return data ? toLang(data.defaultLocale) : PANEL_LANG;
};

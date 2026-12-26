const dateFormat = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

const timeFormat = new Intl.DateTimeFormat("ru-RU", { hour: "2-digit", minute: "2-digit" });

export const formatDate = (iso: string) => dateFormat.format(new Date(iso)).replace(" г.", "");

// Который час сейчас в этом поясе: «23:59»
export const formatZoneTime = (timeZone: string) =>
  new Intl.DateTimeFormat("ru-RU", { timeZone, hour: "2-digit", minute: "2-digit" }).format(new Date());

// «31 дек. 2026, 23:59»
export const formatDateTime = (iso: string) => `${formatDate(iso)}, ${timeFormat.format(new Date(iso))}`;

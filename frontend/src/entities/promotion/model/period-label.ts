import { formatDateTime } from "@/shared/lib/formatters";
import type { Promotion } from "./schemas";

// Ближайшая важная дата: у будущей акции — начало, у текущей — конец, у завершённой — когда закончилась
export const periodLabel = ({ phase, startsAt, endsAt }: Pick<Promotion, "phase" | "startsAt" | "endsAt">) => {
  if (phase === "scheduled" && startsAt) return `с ${formatDateTime(startsAt)}`;
  if (!endsAt) return "без срока окончания";
  return phase === "ended" ? formatDateTime(endsAt) : `до ${formatDateTime(endsAt)}`;
};

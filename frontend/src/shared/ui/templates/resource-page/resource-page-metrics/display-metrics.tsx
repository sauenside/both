import type { ReactNode } from "react";
import { DISPLAY_LABEL, DISPLAY_STATUSES, type DisplayStatusValue } from "@/shared/lib/visibility";
import { DisplayDot } from "../../../primitives/visibility-status";
import { Metric } from "./resource-page-metrics";

type DisplayMetricsProps = {
  // Число для статуса: просто цифра или, например, барабаны
  renderValue: (status: DisplayStatusValue) => ReactNode;
};

// Два овала «● Показан 12» «○ Скрыт 1» для сущности, которую можно только показать или скрыть
export const DisplayMetrics = ({ renderValue }: DisplayMetricsProps) => (
  <>
    {DISPLAY_STATUSES.map((status) => (
      <Metric
        key={status}
        icon={<DisplayDot status={status} />}
        value={renderValue(status)}
        label={DISPLAY_LABEL[status]}
      />
    ))}
  </>
);

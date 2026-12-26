import { DISPLAY_LABEL, type DisplayStatusValue } from "@/shared/lib/visibility";
import { Dot, type DotTone } from "../dot";
import { StatusText } from "../status-text";

const TONE: Record<DisplayStatusValue, DotTone> = {
  visible: "success",
  hidden: "muted",
};

export const DisplayDot = ({ status }: { status: DisplayStatusValue }) => <Dot tone={TONE[status]} />;

// Состояние записи, которую можно только показать или скрыть
export const DisplayStatus = ({ isEnabled }: { isEnabled: boolean }) => {
  const status = isEnabled ? "visible" : "hidden";
  return <StatusText tone={TONE[status]}>{DISPLAY_LABEL[status]}</StatusText>;
};

import { TEXT_CASE } from "@/shared/config/text-case";
import { formatText } from "@/shared/lib/formatters";
import { VISIBILITY_LABEL, type VisibilityLabels, type VisibilityStatus as Status } from "@/shared/lib/visibility";
import { Dot, type DotTone } from "../dot";
import { StatusText } from "../status-text";
import "./visibility-status.css";

const TONE: Record<Status, DotTone> = {
  available: "success",
  unavailable: "warning",
  hidden: "muted",
};

export const VisibilityDot = ({ status }: { status: Status }) => <Dot tone={TONE[status]} />;

type VisibilityStatusProps = {
  status: Status;
  labels?: VisibilityLabels;
  // Подпись под статусом, например «скрыта через родителя»
  note?: string;
};

export const VisibilityStatus = ({ status, labels = VISIBILITY_LABEL, note }: VisibilityStatusProps) => (
  <div className="visibility-status-cell">
    <StatusText tone={TONE[status]}>{labels[status]}</StatusText>
    {note && <div className="visibility-status-note">{formatText(note, TEXT_CASE.hint)}</div>}
  </div>
);

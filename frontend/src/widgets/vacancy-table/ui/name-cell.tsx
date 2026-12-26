import { EMPLOYMENT_TYPE_LABEL, type Vacancy } from "@/entities/vacancy";
import { displayName } from "@/shared/lib/localized";
import { TextCell } from "@/shared/ui/primitives/text-cell";

export const NameCell = ({ vacancy }: { vacancy: Vacancy }) => (
  <TextCell strong hint={EMPLOYMENT_TYPE_LABEL[vacancy.employmentType]}>
    {displayName(vacancy)}
  </TextCell>
);

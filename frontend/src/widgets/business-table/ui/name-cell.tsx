import type { Business } from "@/entities/business";
import { MediaThumb } from "@/entities/media";
import { displayName, pickLocalized } from "@/shared/lib/localized";
import { TextCell } from "@/shared/ui/primitives/text-cell";

// Логотип и название, под ними отметка «по умолчанию» и адрес
export const NameCell = ({ business }: { business: Business }) => (
  <TextCell
    strong
    media={<MediaThumb media={business.logo} />}
    hint={[business.isDefault && "по умолчанию", pickLocalized(business, "address")].filter(Boolean).join(", ")}
  >
    {displayName(business)}
  </TextCell>
);

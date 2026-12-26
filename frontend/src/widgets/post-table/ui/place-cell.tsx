import { POST_PLACE_LABEL, type PostListItem } from "@/entities/post";
import { TEXT_CASE } from "@/shared/config/text-case";
import { formatDateTime, formatText } from "@/shared/lib/formatters";
import { TextCell } from "@/shared/ui/primitives/text-cell";

// Где видна публикация; у новости ещё и когда вышла или выйдет
export const PlaceCell = ({ post: { isListed, publishedAt } }: { post: PostListItem }) => {
  const isScheduled = new Date(publishedAt) > new Date();

  return (
    <TextCell hint={isListed ? `${isScheduled ? "выйдет " : ""}${formatDateTime(publishedAt)}` : undefined}>
      {formatText(POST_PLACE_LABEL[isListed ? "listed" : "unlisted"], TEXT_CASE.label)}
    </TextCell>
  );
};

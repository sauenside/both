import { MediaThumb } from "@/entities/media";
import { displayTitle, type PostListItem } from "@/entities/post";
import { TextCell } from "@/shared/ui/primitives/text-cell";

export const TitleCell = ({ post }: { post: PostListItem }) => (
  <TextCell strong media={<MediaThumb media={post.cover} />}>
    {displayTitle(post)}
  </TextCell>
);

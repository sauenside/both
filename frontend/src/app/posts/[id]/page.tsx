import { PostEditorRoute } from "@/routes/post-editor";
import { createPageMetadata } from "@/shared/lib/metadata";

type PostPageProps = {
  params: Promise<{ id: string }>;
};

export const metadata = createPageMetadata("редактирование публикации");

const PostPage = async ({ params }: PostPageProps) => {
  const { id } = await params;

  return <PostEditorRoute postId={id} />;
};

export default PostPage;

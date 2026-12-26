import { PostEditorRoute } from "@/routes/post-editor";
import { createPageMetadata } from "@/shared/lib/metadata";

export const metadata = createPageMetadata("новая публикация");

const NewPostPage = () => <PostEditorRoute />;

export default NewPostPage;

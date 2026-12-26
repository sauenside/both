"use client";

import { useRouter } from "next/navigation";
import { MediaGallery } from "@/features/media-upload";
import { PostEditor } from "@/features/post-form";
import { ROUTES } from "@/shared/config/routes";
import { FormPage } from "@/shared/ui/templates/form-page";
import { useHeaderTitle } from "@/widgets/header";

type PostEditorRouteProps = {
  // Есть — изменение, нет — создание
  postId?: string;
};

// Страница формы публикации. В шапке — стрелка назад к списку и название формы
export const PostEditorRoute = ({ postId }: PostEditorRouteProps) => {
  const router = useRouter();
  useHeaderTitle(postId ? "редактирование публикации" : "новая публикация", ROUTES.posts);

  return (
    <FormPage>
      <PostEditor
        postId={postId}
        renderMediaGallery={(galleryProps) => <MediaGallery {...galleryProps} sizeHint="горизонтальная от 1200 px" />}
        // Создали — открываем страницу новой публикации, там уже есть QR-код; изменили — остаёмся
        onSaved={(saved) => {
          if (!postId) router.push(ROUTES.post(saved.id));
        }}
        onCancel={() => router.push(ROUTES.posts)}
      />
    </FormPage>
  );
};

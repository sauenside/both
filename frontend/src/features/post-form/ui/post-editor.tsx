"use client";

import type { MediaGalleryRender } from "@/entities/media";
import { POST_NOT_FOUND_MESSAGE, usePost, type Post } from "@/entities/post";
import { ICON_SIZE } from "@/shared/config/icon";
import { TEXT_CASE } from "@/shared/config/text-case";
import { formatText } from "@/shared/lib/formatters";
import { Spinner } from "@/shared/ui/primitives/spinner";
import { FormPageState } from "@/shared/ui/templates/form-page";
import { PostForm } from "./post-form";

type PostEditorProps = {
  // Есть — изменение этой публикации, нет — создание
  postId?: string;
  renderMediaGallery: MediaGalleryRender;
  onSaved: (post: Post) => void;
  onCancel: () => void;
};

// При изменении форма ждёт публикацию, при создании открывается сразу
export const PostEditor = ({ postId, ...formProps }: PostEditorProps) => {
  const editing = usePost(postId ?? null);

  if (postId && editing.isError) {
    return <FormPageState>{formatText(POST_NOT_FOUND_MESSAGE, TEXT_CASE.hint)}</FormPageState>;
  }

  if (postId && !editing.data) {
    return (
      <FormPageState>
        <Spinner size={ICON_SIZE.large} />
      </FormPageState>
    );
  }

  // Другая публикация — новая форма без старых значений
  return <PostForm key={postId ?? "new"} post={editing.data} {...formProps} />;
};

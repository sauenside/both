"use client";

import { useMemo, useState } from "react";
import { useStore } from "@tanstack/react-form";
import { MediaThumb, type MediaGalleryRender } from "@/entities/media";
import { POST_ERROR_MESSAGES, displayTitle, useCreatePost, useUpdatePost, type Post } from "@/entities/post";
import { useEnabledLangs } from "@/entities/settings";
import { PANEL_LANG, type Lang } from "@/shared/config/langs";
import { quote } from "@/shared/lib/formatters";
import { useLeaveGuard } from "@/shared/ui/form/leave-guard";
import { RecordInfo } from "@/shared/ui/form/record-info";
import { TabbedForm, useTabbedForm } from "@/shared/ui/form/tabbed-form";
import { toServerFieldErrors } from "../lib/to-server-field-errors";
import { FIELD_LABEL, FIELD_TAB, FORM_TABS, getTabWarnings } from "../model/form-tabs.config";
import { toFormValues, toPostInput, type PostFormValues } from "../model/post-form.schema";
import { usePostForm } from "../model/use-post-form";
import { MainTab } from "./tabs/main-tab";
import { PicturesTab } from "./tabs/pictures-tab";
import { QrTab } from "./tabs/qr-tab";
import { VisibilityTab } from "./tabs/visibility-tab";

type PostFormProps = {
  // Есть — изменение, нет — создание
  post: Post | undefined;
  renderMediaGallery: MediaGalleryRender;
  // После сохранения: получает сохранённую публикацию
  onSaved: (post: Post) => void;
  // «Отмена»: несохранённые изменения сначала подтверждаются
  onCancel: () => void;
};

// Форма публикации на странице: создание и изменение
export const PostForm = ({ post, renderMediaGallery, onSaved, onCancel }: PostFormProps) => {
  const createPost = useCreatePost();
  const updatePost = useUpdatePost();
  const [lang, setLang] = useState<Lang>(PANEL_LANG);
  const requiredLangs = useEnabledLangs();

  // Значения, с которыми форма открылась; после сохранения изменений — новые значения записи
  const initialValues = useMemo(() => toFormValues(post), [post]);
  const form = usePostForm(initialValues, requiredLangs);
  const values = useStore(form.store, (state) => state.values);
  const title = displayTitle(values);
  const changed = JSON.stringify(values) !== JSON.stringify(initialValues);
  const confirmLeave = useLeaveGuard(changed);

  const controller = useTabbedForm({
    form,
    tabs: FORM_TABS.filter(({ savedOnly }) => !savedOnly || post),
    initialTab: "main",
    warnings: getTabWarnings(values, requiredLangs),
    fieldTab: FIELD_TAB,
    fieldLabels: FIELD_LABEL,
    serverErrors: toServerFieldErrors,
    errorMessages: POST_ERROR_MESSAGES,
    savedMessage: post ? `изменения в ${quote(title)} сохранены` : `публикация ${quote(title)} создана`,
    save: (formValues: PostFormValues) => {
      const input = toPostInput(formValues);
      return post ? updatePost.mutateAsync({ id: post.id, input }) : createPost.mutateAsync(input);
    },
    onSaved,
  });

  return (
    <TabbedForm
      controller={controller}
      title={title}
      media={<MediaThumb media={values.pictures.at(0) ?? null} size="md" />}
      submitLabel={post ? "сохранить" : "создать"}
      onCancel={() => confirmLeave(onCancel)}
      panels={{
        main: <MainTab form={form} lang={lang} onLangChange={setLang} requiredLangs={requiredLangs} />,
        pictures: <PicturesTab form={form} renderMediaGallery={renderMediaGallery} />,
        visibility: <VisibilityTab form={form} />,
        qr: post && <QrTab post={post} />,
        info: post && <RecordInfo record={post} />,
      }}
    />
  );
};

"use client";

import { MEDIA_REQUIREMENTS, type MediaPickerProps } from "@/entities/media";
import { useMediaUpload } from "../model/use-media-upload";
import { FileDropzone } from "./file-dropzone";

type MediaDropzoneProps = MediaPickerProps & {
  // Какая картинка подойдёт лучше: «квадрат от 512 px»
  sizeHint: string;
};

// Одна картинка: новая заменяет прежнюю
export const MediaDropzone = ({ id, value, onChange, invalid, sizeHint }: MediaDropzoneProps) => {
  const { upload, uploadingCount } = useMediaUpload();
  const uploading = uploadingCount > 0;

  return (
    <FileDropzone
      id={id}
      invalid={invalid}
      uploading={uploading}
      previewUrl={value?.urls.card}
      title={
        uploading
          ? "загружаем…"
          : value
            ? `${value.width} × ${value.height} px`
            : "выберите или перетащите картинку"
      }
      hint={value ? "нажмите или перетащите файл, чтобы заменить" : `${MEDIA_REQUIREMENTS}, ${sizeHint}`}
      onFiles={async (files) => {
        const [media] = await upload(files);
        if (media) onChange(media);
      }}
    />
  );
};

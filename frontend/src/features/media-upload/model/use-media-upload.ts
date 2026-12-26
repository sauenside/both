import { useMutation } from "@tanstack/react-query";
import {
  MEDIA_ACCEPT,
  MEDIA_ERROR_MESSAGES,
  MEDIA_FORMATS_TEXT,
  MEDIA_MAX_SIZE,
  MEDIA_MAX_SIZE_MB,
  mediaApi,
  type Media,
} from "@/entities/media";
import { getApiErrorMessage } from "@/shared/api/schemas";
import { quote } from "@/shared/lib/formatters";
import { FORM_UPLOAD_KEY } from "@/shared/ui/form/tabbed-form";
import { toast } from "@/shared/ui/overlays/toast";

type UploadResult = { media: Media } | { error: string };

// Одно уведомление на загрузку: новая попытка заменяет прежнее
const TOAST_ID = "media-upload";

// Не все сразу: чтобы узнать размер картинки, браузер целиком разворачивает её в памяти
const PARALLEL_UPLOADS = 4;

const uploadFile = async (file: File): Promise<UploadResult> => {
  if (!MEDIA_ACCEPT.includes(file.type)) return { error: `подходят только ${MEDIA_FORMATS_TEXT}` };
  if (file.size > MEDIA_MAX_SIZE) {
    return { error: `файл больше ${MEDIA_MAX_SIZE_MB} МБ, уменьшите его и попробуйте снова` };
  }
  try {
    return { media: await mediaApi.upload(file) };
  } catch (error) {
    return { error: getApiErrorMessage(error, MEDIA_ERROR_MESSAGES) };
  }
};

// Результаты в порядке выбора файлов, кто бы ни загрузился первым
const uploadFiles = async (files: File[]) => {
  const results: UploadResult[] = [];
  const queue = files.entries();
  const work = async () => {
    for (const [index, file] of queue) results[index] = await uploadFile(file);
  };
  await Promise.all(Array.from({ length: PARALLEL_UPLOADS }, work));
  return results;
};

const showErrors = (files: File[], results: UploadResult[]) => {
  const errors = results.flatMap((result, index) =>
    "error" in result ? [{ name: files[index].name, text: result.error }] : [],
  );
  if (errors.length === 0) return;
  if (files.length === 1) return toast.error("картинка не загружена", { id: TOAST_ID, text: errors[0].text });
  toast.error(`не загружено: ${errors.length} из ${files.length}`, {
    id: TOAST_ID,
    items: errors.map(({ name, text }) => `${quote(name)}: ${text}`),
  });
};

// Загрузка одного или нескольких файлов: возвращает загруженные картинки, об ошибках сообщает сама
export const useMediaUpload = () => {
  const { mutateAsync, isPending, variables } = useMutation({ mutationKey: FORM_UPLOAD_KEY, mutationFn: uploadFiles });

  // Через промис, а не колбэки mutate: ответ дойдёт, даже если вкладку формы успели сменить
  const upload = async (files: File[]) => {
    toast.dismiss(TOAST_ID);
    const results = await mutateAsync(files);
    showErrors(files, results);
    return results.flatMap((result) => ("media" in result ? [result.media] : []));
  };

  return { upload, uploadingCount: isPending ? variables.length : 0 };
};

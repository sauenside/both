"use client";

import { useRouter } from "next/navigation";
import { ComponentEditor } from "@/features/component-form";
import { MediaDropzone } from "@/features/media-upload";
import { ROUTES } from "@/shared/config/routes";
import { FormPage } from "@/shared/ui/templates/form-page";
import { useHeaderTitle } from "@/widgets/header";

type ComponentEditorRouteProps = {
  // Есть — изменение, нет — создание
  componentId?: string;
};

// Страница формы компонента. В шапке — стрелка назад к списку и название формы
export const ComponentEditorRoute = ({ componentId }: ComponentEditorRouteProps) => {
  const router = useRouter();
  useHeaderTitle(componentId ? "редактирование компонента" : "новый компонент", ROUTES.components);

  return (
    <FormPage>
      <ComponentEditor
        componentId={componentId}
        renderMediaPicker={(pickerProps) => <MediaDropzone {...pickerProps} sizeHint="квадрат от 512 px" />}
        // Создали — открываем страницу нового компонента; изменили — остаёмся
        onSaved={(saved) => {
          if (!componentId) router.push(ROUTES.component(saved.id));
        }}
        onCancel={() => router.push(ROUTES.components)}
      />
    </FormPage>
  );
};

"use client";

import { useRouter } from "next/navigation";
import { LabelEditor } from "@/features/label-form";
import { ROUTES } from "@/shared/config/routes";
import { FormPage } from "@/shared/ui/templates/form-page";
import { useHeaderTitle } from "@/widgets/header";

type LabelEditorRouteProps = {
  // Есть — изменение, нет — создание
  labelId?: string;
};

// Страница формы метки. В шапке — стрелка назад к списку и название формы
export const LabelEditorRoute = ({ labelId }: LabelEditorRouteProps) => {
  const router = useRouter();
  useHeaderTitle(labelId ? "редактирование метки" : "новая метка", ROUTES.labels);

  return (
    <FormPage>
      <LabelEditor
        labelId={labelId}
        // Создали — открываем страницу новой метки; изменили — остаёмся
        onSaved={(saved) => {
          if (!labelId) router.push(ROUTES.label(saved.id));
        }}
        onCancel={() => router.push(ROUTES.labels)}
      />
    </FormPage>
  );
};

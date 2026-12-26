"use client";

import { useRouter } from "next/navigation";
import { AttributeEditor } from "@/features/attribute-form";
import { ROUTES } from "@/shared/config/routes";
import { FormPage } from "@/shared/ui/templates/form-page";
import { useHeaderTitle } from "@/widgets/header";

type AttributeEditorRouteProps = {
  // Есть — изменение, нет — создание
  attributeId?: string;
};

// Страница формы атрибута. В шапке — стрелка назад к списку и название формы
export const AttributeEditorRoute = ({ attributeId }: AttributeEditorRouteProps) => {
  const router = useRouter();
  useHeaderTitle(attributeId ? "редактирование атрибута" : "новый атрибут", ROUTES.attributes);

  return (
    <FormPage>
      <AttributeEditor
        attributeId={attributeId}
        // Создали — открываем страницу нового атрибута; изменили — остаёмся
        onSaved={(saved) => {
          if (!attributeId) router.push(ROUTES.attribute(saved.id));
        }}
        onCancel={() => router.push(ROUTES.attributes)}
      />
    </FormPage>
  );
};

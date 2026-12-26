"use client";

import { useRouter } from "next/navigation";
import { BusinessEditor } from "@/features/business-form";
import { MediaDropzone } from "@/features/media-upload";
import { ROUTES } from "@/shared/config/routes";
import { FormPage } from "@/shared/ui/templates/form-page";
import { useHeaderTitle } from "@/widgets/header";

type BusinessEditorRouteProps = {
  // Есть — изменение, нет — создание
  businessId?: string;
};

// Страница формы филиала. В шапке — стрелка назад к списку и название формы
export const BusinessEditorRoute = ({ businessId }: BusinessEditorRouteProps) => {
  const router = useRouter();
  useHeaderTitle(businessId ? "редактирование филиала" : "новый филиал", ROUTES.businesses);

  return (
    <FormPage>
      <BusinessEditor
        businessId={businessId}
        renderLogoPicker={(pickerProps) => <MediaDropzone {...pickerProps} sizeHint="квадрат от 512 px" />}
        renderCoverPicker={(pickerProps) => <MediaDropzone {...pickerProps} sizeHint="горизонтальная от 1200 px" />}
        // Создали — открываем страницу нового филиала; изменили — остаёмся
        onSaved={(saved) => {
          if (!businessId) router.push(ROUTES.business(saved.id));
        }}
        onCancel={() => router.push(ROUTES.businesses)}
      />
    </FormPage>
  );
};

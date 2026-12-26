"use client";

import { useRouter } from "next/navigation";
import { VacancyEditor } from "@/features/vacancy-form";
import { ROUTES } from "@/shared/config/routes";
import { FormPage } from "@/shared/ui/templates/form-page";
import { useHeaderTitle } from "@/widgets/header";

type VacancyEditorRouteProps = {
  // Есть — изменение, нет — создание
  vacancyId?: string;
};

// Страница формы вакансии. В шапке — стрелка назад к списку и название формы
export const VacancyEditorRoute = ({ vacancyId }: VacancyEditorRouteProps) => {
  const router = useRouter();
  useHeaderTitle(vacancyId ? "редактирование вакансии" : "новая вакансия", ROUTES.vacancies);

  return (
    <FormPage>
      <VacancyEditor
        vacancyId={vacancyId}
        // Создали — открываем страницу новой вакансии; изменили — остаёмся
        onSaved={(saved) => {
          if (!vacancyId) router.push(ROUTES.vacancy(saved.id));
        }}
        onCancel={() => router.push(ROUTES.vacancies)}
      />
    </FormPage>
  );
};

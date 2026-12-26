import { VacancyEditorRoute } from "@/routes/vacancy-editor";
import { createPageMetadata } from "@/shared/lib/metadata";

export const metadata = createPageMetadata("новая вакансия");

const NewVacancyPage = () => <VacancyEditorRoute />;

export default NewVacancyPage;

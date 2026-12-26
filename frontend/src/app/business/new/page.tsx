import { BusinessEditorRoute } from "@/routes/business-editor";
import { createPageMetadata } from "@/shared/lib/metadata";

export const metadata = createPageMetadata("новый филиал");

const NewBusinessPage = () => <BusinessEditorRoute />;

export default NewBusinessPage;

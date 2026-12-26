import { PromotionEditorRoute } from "@/routes/promotion-editor";
import { createPageMetadata } from "@/shared/lib/metadata";

export const metadata = createPageMetadata("новая акция");

const NewPromotionPage = () => <PromotionEditorRoute />;

export default NewPromotionPage;

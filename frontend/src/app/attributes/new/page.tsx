import { AttributeEditorRoute } from "@/routes/attribute-editor";
import { createPageMetadata } from "@/shared/lib/metadata";

export const metadata = createPageMetadata("новый атрибут");

const NewAttributePage = () => <AttributeEditorRoute />;

export default NewAttributePage;

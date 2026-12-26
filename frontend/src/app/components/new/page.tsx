import { ComponentEditorRoute } from "@/routes/component-editor";
import { createPageMetadata } from "@/shared/lib/metadata";

export const metadata = createPageMetadata("новый компонент");

const NewComponentPage = () => <ComponentEditorRoute />;

export default NewComponentPage;

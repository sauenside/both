import { ModifierEditorRoute } from "@/routes/modifier-editor";
import { createPageMetadata } from "@/shared/lib/metadata";

export const metadata = createPageMetadata("новый модификатор");

const NewModifierPage = () => <ModifierEditorRoute />;

export default NewModifierPage;

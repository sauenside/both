import { LabelEditorRoute } from "@/routes/label-editor";
import { createPageMetadata } from "@/shared/lib/metadata";

export const metadata = createPageMetadata("новая метка");

const NewLabelPage = () => <LabelEditorRoute />;

export default NewLabelPage;

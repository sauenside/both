import { CategoryEditorRoute } from "@/routes/category-editor";
import type { RouteOrigin } from "@/shared/config/routes";
import { createPageMetadata } from "@/shared/lib/metadata";

type CategoryPageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ from?: RouteOrigin }>;
};

export const metadata = createPageMetadata("редактирование категории");

const CategoryPage = async ({ params, searchParams }: CategoryPageProps) => {
  const { id } = await params;
  const { from } = await searchParams;

  return <CategoryEditorRoute mode="edit" categoryId={id} from={from} />;
};

export default CategoryPage;

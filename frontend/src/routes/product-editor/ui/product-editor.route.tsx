"use client";

import { useRouter } from "next/navigation";
import { MediaGallery } from "@/features/media-upload";
import { ProductEditor } from "@/features/product-form";
import { ROUTES, type RouteOrigin } from "@/shared/config/routes";
import { FormPage } from "@/shared/ui/templates/form-page";
import { useHeaderTitle } from "@/widgets/header";

type ProductEditorRouteProps = {
  // Есть — изменение, нет — создание
  productId?: string;
  // В какой категории создать новый
  categoryId?: string;
  from?: RouteOrigin;
};

// Страница формы товара. В шапке — стрелка назад к списку или в меню и название формы
export const ProductEditorRoute = ({ productId, categoryId, from }: ProductEditorRouteProps) => {
  const router = useRouter();
  const backHref = from === "menu" ? ROUTES.menu : ROUTES.products;
  useHeaderTitle(productId ? "редактирование товара" : "новый товар", backHref);

  return (
    <FormPage>
      <ProductEditor
        productId={productId}
        categoryId={categoryId}
        renderMediaGallery={(galleryProps) => <MediaGallery {...galleryProps} sizeHint="квадрат от 1024 px" />}
        // Создали — открываем страницу нового товара; изменили — остаёмся
        onSaved={(saved) => {
          if (!productId) router.push(ROUTES.product(saved.id, from));
        }}
        onCancel={() => router.push(backHref)}
      />
    </FormPage>
  );
};

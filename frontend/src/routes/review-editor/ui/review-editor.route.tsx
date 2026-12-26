"use client";

import { useRouter } from "next/navigation";
import { ReviewEditor } from "@/features/review-form";
import { ROUTES } from "@/shared/config/routes";
import { FormPage } from "@/shared/ui/templates/form-page";
import { useHeaderTitle } from "@/widgets/header";

// Страница отзыва. В шапке — стрелка назад к списку
export const ReviewEditorRoute = ({ reviewId }: { reviewId: string }) => {
  const router = useRouter();
  useHeaderTitle("отзыв", ROUTES.reviews);

  return (
    <FormPage>
      <ReviewEditor reviewId={reviewId} onCancel={() => router.push(ROUTES.reviews)} />
    </FormPage>
  );
};

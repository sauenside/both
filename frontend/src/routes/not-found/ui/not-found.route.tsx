"use client";

import { SearchX } from "lucide-react";
import { useRouter } from "next/navigation";
import { ICON_SIZE } from "@/shared/config/icon";
import { ROUTES } from "@/shared/config/routes";
import { Button } from "@/shared/ui/controls/button";
import { StatusPage } from "@/shared/ui/templates/status-page";
import { useHeaderTitle } from "@/widgets/header";

// Адреса нет: меню слева остаётся, отсюда можно вернуться к категориям
export const NotFoundRoute = () => {
  const router = useRouter();
  useHeaderTitle("страница не найдена");

  return (
    <StatusPage
      icon={<SearchX size={ICON_SIZE.extraLarge} />}
      text="адрес неверный или страницу удалили"
      action={<Button onClick={() => router.push(ROUTES.categories)}>к категориям</Button>}
    />
  );
};

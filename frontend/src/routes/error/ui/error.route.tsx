"use client";

import { TriangleAlert } from "lucide-react";
import { ICON_SIZE } from "@/shared/config/icon";
import { Button } from "@/shared/ui/controls/button";
import { StatusPage } from "@/shared/ui/templates/status-page";
import { useHeaderTitle } from "@/widgets/header";

type ErrorRouteProps = {
  retry: () => void;
};

export const ErrorRoute = ({ retry }: ErrorRouteProps) => {
  useHeaderTitle("страница не открылась");

  return (
    <StatusPage
      icon={<TriangleAlert size={ICON_SIZE.extraLarge} />}
      text="произошла ошибка, попробуйте открыть страницу ещё раз"
      action={<Button onClick={retry}>попробовать ещё раз</Button>}
    />
  );
};
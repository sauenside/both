"use client";

import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { ICON_SIZE, ICON_STROKE } from "@/shared/config/icon";
import { Button } from "../controls/button";

type CreateButtonProps = {
  // Страница создания записи
  href: string;
  label?: string;
};

export const CreateButton = ({ href, label = "создать" }: CreateButtonProps) => {
  const router = useRouter();

  return (
    <Button variant="primary" onClick={() => router.push(href)}>
      <Plus size={ICON_SIZE.medium} strokeWidth={ICON_STROKE.bold} />
      {label}
    </Button>
  );
};

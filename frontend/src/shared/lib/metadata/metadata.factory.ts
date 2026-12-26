import type { Metadata } from "next";
import { TEXT_CASE } from "@/shared/config/text-case";
import { formatText } from "../formatters";

export const createPageMetadata = (title: string): Metadata => ({
  title: formatText(title, TEXT_CASE.title),
});
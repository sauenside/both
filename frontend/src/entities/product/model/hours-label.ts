import { toTimeInput } from "@/shared/lib/time-input";
import type { Product } from "./schemas";

// Часы товара: «с 08:00 до 12:00», null — доступен весь день
export const hoursLabel = ({ availableFrom, availableUntil }: Pick<Product, "availableFrom" | "availableUntil">) =>
  availableFrom === null || availableUntil === null
    ? null
    : `с ${toTimeInput(availableFrom)} до ${toTimeInput(availableUntil)}`;

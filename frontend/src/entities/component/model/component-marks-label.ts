import type { Component } from "./schemas";

// Чем компонент отличается от обычного: «аллерген, скрыт»; ничем — пустая строка
export const componentMarksLabel = ({ isAllergen, isEnabled }: Pick<Component, "isAllergen" | "isEnabled">) =>
  [isAllergen && "аллерген", !isEnabled && "скрыт"].filter(Boolean).join(", ");

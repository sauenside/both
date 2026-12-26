import type { Modifier } from "./schemas";

// Правило выбора одной строкой: «обязательно, 1», «до 3», «сколько угодно»
export const selectionLabel = ({ isRequired, maxSelect }: Pick<Modifier, "isRequired" | "maxSelect">) => {
  const limit =
    maxSelect === null ? "сколько угодно" : isRequired && maxSelect === 1 ? `${maxSelect}` : `до ${maxSelect}`;
  return isRequired ? `обязательно, ${limit}` : limit;
};

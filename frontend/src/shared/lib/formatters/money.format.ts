import { formatNumber } from "./number.format";

// 1200 → «1 200 ₸»
export const formatMoney = (value: number) => `${formatNumber(value)} ₸`;

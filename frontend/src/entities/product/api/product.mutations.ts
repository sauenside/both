import { productHooks } from "./product.queries";

// Мутации из фабрики: после успеха сбрасывают весь кэш товаров
export const useCreateProduct = productHooks.useCreate;
export const useUpdateProduct = productHooks.useUpdate;
export const useBulkUpdateProducts = productHooks.useBulkUpdate;
export const useBulkDeleteProducts = productHooks.useBulkDelete;

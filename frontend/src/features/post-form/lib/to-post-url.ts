// Ссылка для QR-кода. Ведёт на id, а не на slug: slug можно изменить, а напечатанный код нет
export const toPostUrl = (siteUrl: string, postId: string) => `${siteUrl.replace(/\/+$/, "")}/posts/${postId}`;

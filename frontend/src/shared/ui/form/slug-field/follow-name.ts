import type { Lang } from "@/shared/config/langs";
import type { AnyForm } from "@/shared/lib/form";
import { slugify } from "@/shared/lib/slug";

// Адрес следует за русским названием, пока его не поменяли вручную (поле формы slugAuto)
export const followName = (form: AnyForm) => (lang: Lang, name: string) => {
  if (lang === "Ru" && form.getFieldValue("slugAuto")) form.setFieldValue("slug", slugify(name));
};

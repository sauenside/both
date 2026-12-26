import type { Lang } from "@/shared/config/langs";
import { LocalizedFields } from "@/shared/ui/form/localized-fields";
import { SlugField, followName } from "@/shared/ui/form/slug-field";
import type { PostForm } from "../../model/use-post-form";

const TITLE_PLACEHOLDERS: Record<Lang, string> = {
  Ru: "например, кофемашина 1961 года",
  Kk: "мысалы, 1961 жылғы кофемашина",
  En: "for example, coffee machine from 1961",
};

const TITLE_FIELD = { key: "title", label: "заголовок", missingHint: "нет заголовка" };

const CONTENT_FIELD = { key: "content", label: "текст", rows: 12 };

type MainTabProps = {
  form: PostForm;
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  requiredLangs: readonly Lang[];
};

// Заголовок и текст на трёх языках и адрес на сайте
export const MainTab = ({ form, lang, onLangChange, requiredLangs }: MainTabProps) => (
  <>
    <LocalizedFields
      form={form}
      nameField={TITLE_FIELD}
      descriptionField={CONTENT_FIELD}
      idPrefix="post"
      lang={lang}
      onLangChange={onLangChange}
      requiredLangs={requiredLangs}
      namePlaceholders={TITLE_PLACEHOLDERS}
      descriptionPlaceholder="расскажите всё, что хотите, абзацы сохранятся"
      onNameChange={followName(form)}
    />
    <SlugField
      form={form}
      idPrefix="post"
      placeholder="kofemashina-1961-goda"
      hint="часть ссылки на публикацию, собирается из русского заголовка, на QR-код не влияет"
    />
  </>
);

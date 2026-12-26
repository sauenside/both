"use client";

import { useMemo, useState } from "react";
import { useStore } from "@tanstack/react-form";
import { MediaThumb, type MediaPickerRender } from "@/entities/media";
import {
  PROMOTION_ERROR_MESSAGES,
  PROMOTION_PHASE_LABEL,
  discountLabel,
  periodLabel,
  useCreatePromotion,
  useUpdatePromotion,
  type Promotion,
} from "@/entities/promotion";
import { useEnabledLangs } from "@/entities/settings";
import { PANEL_LANG, type Lang } from "@/shared/config/langs";
import { TEXT_CASE } from "@/shared/config/text-case";
import { formatText, quote } from "@/shared/lib/formatters";
import { displayName } from "@/shared/lib/localized";
import { useLeaveGuard } from "@/shared/ui/form/leave-guard";
import { RecordInfo } from "@/shared/ui/form/record-info";
import { TabbedForm, useTabbedForm } from "@/shared/ui/form/tabbed-form";
import { VisibilitySettings } from "@/shared/ui/form/visibility-settings";
import { toServerFieldErrors } from "../lib/to-server-field-errors";
import { FIELD_LABEL, FIELD_TAB, FORM_TABS, getTabWarnings } from "../model/form-tabs.config";
import { toFormValues, toPromotionInput, type PromotionFormValues } from "../model/promotion-form.schema";
import { usePromotionForm } from "../model/use-promotion-form";
import { BannerTab } from "./tabs/banner-tab";
import { MainTab } from "./tabs/main-tab";
import { ProductsTab } from "./tabs/products-tab";
import { TermsTab } from "./tabs/terms-tab";

type PromotionFormProps = {
  // Есть — изменение, нет — создание
  promotion: Promotion | undefined;
  defaultPosition: number;
  renderMediaPicker: MediaPickerRender;
  // После сохранения: получает сохранённую акцию
  onSaved: (promotion: Promotion) => void;
  // «Отмена»: несохранённые изменения сначала подтверждаются
  onCancel: () => void;
};

// Форма акции на странице: создание и изменение
export const PromotionForm = ({
  promotion,
  defaultPosition,
  renderMediaPicker,
  onSaved,
  onCancel,
}: PromotionFormProps) => {
  const createPromotion = useCreatePromotion();
  const updatePromotion = useUpdatePromotion();
  const [lang, setLang] = useState<Lang>(PANEL_LANG);
  const requiredLangs = useEnabledLangs();

  // Значения, с которыми форма открылась; после сохранения изменений — новые значения записи
  const initialValues = useMemo(() => toFormValues(promotion, defaultPosition), [promotion, defaultPosition]);
  const form = usePromotionForm(initialValues, requiredLangs);
  const values = useStore(form.store, (state) => state.values);
  const name = displayName(values);
  const changed = JSON.stringify(values) !== JSON.stringify(initialValues);
  const confirmLeave = useLeaveGuard(changed);

  const controller = useTabbedForm({
    form,
    // «Информация» есть только у существующей акции
    tabs: FORM_TABS.filter((item) => item.value !== "info" || promotion),
    initialTab: "main",
    warnings: getTabWarnings(values, requiredLangs),
    fieldTab: FIELD_TAB,
    fieldLabels: FIELD_LABEL,
    serverErrors: toServerFieldErrors,
    errorMessages: PROMOTION_ERROR_MESSAGES,
    savedMessage: promotion ? `изменения в ${quote(name)} сохранены` : `акция ${quote(name)} создана`,
    save: (formValues: PromotionFormValues) => {
      const input = toPromotionInput(formValues);
      return promotion
        ? updatePromotion.mutateAsync({ id: promotion.id, input })
        : createPromotion.mutateAsync(input);
    },
    onSaved: (saved) => {
      // Сервер мог убрать лишнее, например размер у акции без скидки: форма показывает сохранённое
      form.reset(toFormValues(saved, defaultPosition));
      onSaved(saved);
    },
  });

  return (
    <TabbedForm
      controller={controller}
      title={name}
      subtitle={promotion && `${PROMOTION_PHASE_LABEL[promotion.phase]}, ${discountLabel(promotion)}`}
      media={<MediaThumb media={values.picture} size="md" />}
      submitLabel={promotion ? "сохранить" : "создать"}
      onCancel={() => confirmLeave(onCancel)}
      panels={{
        main: <MainTab form={form} lang={lang} onLangChange={setLang} requiredLangs={requiredLangs} />,
        terms: <TermsTab form={form} />,
        products: <ProductsTab form={form} />,
        banner: <BannerTab form={form} renderMediaPicker={renderMediaPicker} />,
        visibility: <VisibilitySettings form={form} idPrefix="promotion" />,
        info: promotion && (
          <RecordInfo
            record={promotion}
            rows={[
              { label: "скидка", value: formatText(discountLabel(promotion), TEXT_CASE.label) },
              { label: "срок", value: formatText(periodLabel(promotion), TEXT_CASE.label) },
              { label: "товаров", value: promotion.products.length },
            ]}
          />
        ),
      }}
    />
  );
};

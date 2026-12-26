import { BUSINESS_DEFAULT_HIDDEN_MESSAGE, BUSINESS_DEFAULT_REQUIRED_MESSAGE } from "@/entities/business";
import { createServerFieldErrors, sameFields } from "@/shared/lib/form";
import { localizedFields, localizedKeys } from "@/shared/lib/localized";
import { RULE_MESSAGES } from "@/shared/lib/schemas";
import { BUSINESS_RULE_MESSAGES, type BusinessFormValues } from "../model/business-form.schema";

type FormField = keyof BusinessFormValues;

const PICTURE_MESSAGE = "картинка не найдена или не загрузилась, загрузите её заново";

// Ошибки полей из ответа API: { поле формы филиала: текст }, тексты те же, что у правил формы
export const toServerFieldErrors = createServerFieldErrors<FormField>({
  fields: {
    ...sameFields([
      ...localizedKeys("name"),
      ...localizedKeys("description"),
      ...localizedKeys("address"),
      "position",
      "phones",
      "email",
      "links",
      "mapUrl",
      "siteUrl",
      "schedule",
      "serviceCharge",
      "wifiName",
      "wifiPassword",
      "isDefault",
      "isEnabled",
    ]),
    // В форме картинки хранятся объектами, в API — id
    logoId: "logo",
    coverId: "cover",
  },
  fieldMessages: {
    ...localizedFields("name", () => RULE_MESSAGES.nameRequired),
    position: RULE_MESSAGES.position,
    email: BUSINESS_RULE_MESSAGES.email,
    mapUrl: BUSINESS_RULE_MESSAGES.url,
    siteUrl: BUSINESS_RULE_MESSAGES.url,
    serviceCharge: BUSINESS_RULE_MESSAGES.serviceCharge,
    wifiName: BUSINESS_RULE_MESSAGES.wifiName,
    logo: PICTURE_MESSAGE,
    cover: PICTURE_MESSAGE,
  },
  codeMessages: {
    BUSINESS_DEFAULT_REQUIRED: { isDefault: BUSINESS_DEFAULT_REQUIRED_MESSAGE },
    BUSINESS_DEFAULT_HIDDEN: { isEnabled: BUSINESS_DEFAULT_HIDDEN_MESSAGE },
  },
});

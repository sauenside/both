import { z } from "zod";
import {
  LINK_LABEL,
  LINK_TYPES,
  WEEKDAYS,
  WEEKDAY_LABEL,
  type Business,
  type BusinessInput,
  type LinkType,
} from "@/entities/business";
import { mediaSchema } from "@/entities/media";
import type { Lang } from "@/shared/config/langs";
import { INCOMPLETE_DATE } from "@/shared/lib/date-input";
import { localizedFields, localizedShape, missingLangs } from "@/shared/lib/localized";
import { RULE_MESSAGES, descriptionRule, nameRule, phoneRule, positionRule } from "@/shared/lib/schemas";
import { fromTimeInput, toTimeInput } from "@/shared/lib/time-input";
import { toUrl } from "../lib/to-url";

// Те же границы проверяет сервер
export const PHONES_MAX = 10;
const ADDRESS_MAX = 200;
const WIFI_NAME_MAX = 32;
const WIFI_PASSWORD_MAX = 63;
const SERVICE_CHARGE_MAX = 100;

export const BUSINESS_RULE_MESSAGES = {
  address: `не длиннее ${ADDRESS_MAX} символов`,
  email: "например, hello@milady.com",
  url: "вставьте ссылку целиком",
  dayPair: "укажите и начало, и конец",
  incompleteTime: "укажите часы и минуты",
  serviceCharge: `целое число от 1 до ${SERVICE_CHARGE_MAX}`,
  wifiName: "укажите название сети",
  wifiNameTooLong: `не длиннее ${WIFI_NAME_MAX} символов`,
  wifiPasswordTooLong: `не длиннее ${WIFI_PASSWORD_MAX} символов`,
} as const;

const urlSchema = z.url({ protocol: /^https?$/, hostname: /\./ }).max(500);

const isUrl = (value: string) => value.trim() === "" || urlSchema.safeParse(toUrl(value)).success;

const urlRule = z.string().refine(isUrl, BUSINESS_RULE_MESSAGES.url);

// Время «08:00», пусто в обоих полях — выходной
const dayShape = z.object({ opensAt: z.string(), closesAt: z.string() });

export type DayFormValues = z.infer<typeof dayShape>;

const DAY_OFF: DayFormValues = { opensAt: "", closesAt: "" };

const formShape = z.object({
  ...localizedShape("name", nameRule),
  ...localizedShape("description", descriptionRule),
  ...localizedShape("address", z.string().max(ADDRESS_MAX, BUSINESS_RULE_MESSAGES.address)),
  position: positionRule,
  logo: mediaSchema.nullable(),
  cover: mediaSchema.nullable(),
  // Пустые строки не сохраняются
  phones: z.array(z.string()),
  email: z.email(BUSINESS_RULE_MESSAGES.email).or(z.literal("")),
  // Ссылка на каждую соцсеть, пусто — её нет
  links: z.record(z.enum(LINK_TYPES), z.string()),
  mapUrl: urlRule,
  siteUrl: urlRule,
  // Семь дней с понедельника
  schedule: z.array(dayShape),
  // Только цифры, пусто — не берут
  serviceCharge: z
    .string()
    .refine(
      (value) => value === "" || (Number(value) >= 1 && Number(value) <= SERVICE_CHARGE_MAX),
      BUSINESS_RULE_MESSAGES.serviceCharge,
    ),
  wifiName: z.string().max(WIFI_NAME_MAX, BUSINESS_RULE_MESSAGES.wifiNameTooLong),
  wifiPassword: z.string().max(WIFI_PASSWORD_MAX, BUSINESS_RULE_MESSAGES.wifiPasswordTooLong),
  isDefault: z.boolean(),
  isEnabled: z.boolean(),
});

export type BusinessFormValues = z.infer<typeof formShape>;

const getDayIssue = ({ opensAt, closesAt }: DayFormValues) => {
  if ([opensAt, closesAt].includes(INCOMPLETE_DATE)) return BUSINESS_RULE_MESSAGES.incompleteTime;
  return (opensAt === "") !== (closesAt === "") ? BUSINESS_RULE_MESSAGES.dayPair : undefined;
};

// requiredLangs — включённые на сайте языки: на них название обязательно, на остальных может быть пустым.
// У строк списков нет своей подписи в уведомлении, поэтому она стоит в самом тексте ошибки
export const createBusinessFormSchema = (requiredLangs: readonly Lang[]) =>
  formShape.superRefine((values, ctx) => {
    const addIssue = (path: (string | number)[], message: string) => ctx.addIssue({ code: "custom", path, message });

    for (const lang of missingLangs(values, "name", requiredLangs)) {
      addIssue([`name${lang}`], RULE_MESSAGES.nameRequired);
    }
    values.phones.forEach((phone, index) => {
      if (phone.trim() && !phoneRule.safeParse(phone).success) {
        addIssue(["phones", index], `телефон ${index + 1}: ${RULE_MESSAGES.phone}`);
      }
    });
    for (const type of LINK_TYPES) {
      if (!isUrl(values.links[type])) addIssue(["links", type], `${LINK_LABEL[type]}: ${BUSINESS_RULE_MESSAGES.url}`);
    }
    values.schedule.forEach((day, index) => {
      const issue = getDayIssue(day);
      if (!issue) return;
      const field = day.opensAt === "" || day.opensAt === INCOMPLETE_DATE ? "opensAt" : "closesAt";
      addIssue(["schedule", index, field], `${WEEKDAY_LABEL[WEEKDAYS[index]]}: ${issue}`);
    });
    if (values.wifiPassword.trim() && !values.wifiName.trim()) addIssue(["wifiName"], BUSINESS_RULE_MESSAGES.wifiName);
  });

type FormDefaults = {
  position: number;
  // Первый филиал сразу становится филиалом по умолчанию
  isDefault: boolean;
};

export const toFormValues = (business: Business | undefined, defaults: FormDefaults): BusinessFormValues => ({
  ...localizedFields("name", (key) => business?.[key] ?? ""),
  ...localizedFields("description", (key) => business?.[key] ?? ""),
  ...localizedFields("address", (key) => business?.[key] ?? ""),
  position: business?.position ?? defaults.position,
  logo: business?.logo ?? null,
  cover: business?.cover ?? null,
  // Поле для первого номера открыто сразу
  phones: business?.phones.length ? business.phones : [""],
  email: business?.email ?? "",
  links: Object.fromEntries(
    LINK_TYPES.map((type) => [type, business?.links.find((link) => link.type === type)?.url ?? ""]),
  ) as Record<LinkType, string>,
  mapUrl: business?.mapUrl ?? "",
  siteUrl: business?.siteUrl ?? "",
  schedule: WEEKDAYS.map((weekday) => {
    const day = business?.schedule.find((item) => item.weekday === weekday);
    return day ? { opensAt: toTimeInput(day.opensAt), closesAt: toTimeInput(day.closesAt) } : DAY_OFF;
  }),
  serviceCharge: String(business?.serviceCharge ?? ""),
  wifiName: business?.wifiName ?? "",
  wifiPassword: business?.wifiPassword ?? "",
  isDefault: business?.isDefault ?? defaults.isDefault,
  isEnabled: business?.isEnabled ?? true,
});

// Незаполненное сервер хранит как null, а пустые строки списков не получает
export const toBusinessInput = ({ logo, cover, ...values }: BusinessFormValues): BusinessInput => ({
  ...values,
  ...localizedFields("name", (key) => values[key].trim()),
  ...localizedFields("description", (key) => values[key].trim()),
  ...localizedFields("address", (key) => values[key].trim()),
  logoId: logo?.id ?? null,
  coverId: cover?.id ?? null,
  phones: values.phones.map((phone) => phone.trim()).filter(Boolean),
  email: values.email || null,
  links: LINK_TYPES.map((type) => ({ type, url: toUrl(values.links[type]) })).filter(({ url }) => url),
  mapUrl: toUrl(values.mapUrl) || null,
  siteUrl: toUrl(values.siteUrl) || null,
  schedule: values.schedule.flatMap((day, index) => {
    const [opensAt, closesAt] = [fromTimeInput(day.opensAt), fromTimeInput(day.closesAt)];
    return opensAt === null || closesAt === null ? [] : [{ weekday: WEEKDAYS[index], opensAt, closesAt }];
  }),
  serviceCharge: values.serviceCharge ? Number(values.serviceCharge) : null,
  wifiName: values.wifiName.trim() || null,
  wifiPassword: values.wifiPassword.trim() || null,
});

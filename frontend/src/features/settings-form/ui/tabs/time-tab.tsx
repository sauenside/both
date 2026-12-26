import { TEXT_CASE } from "@/shared/config/text-case";
import { formatText, formatZoneTime } from "@/shared/lib/formatters";
import { Field } from "@/shared/ui/form/field";
import { Dropdown, MenuItem, MenuOptions } from "@/shared/ui/overlays/dropdown";
import { TIME_ZONES } from "../../model/time-zones.config";
import type { SettingsForm } from "../../model/use-settings-form";

const cityOf = (timeZone: string) => {
  const known = TIME_ZONES.find(({ value }) => value === timeZone);
  return known ? formatText(known.city, TEXT_CASE.name) : timeZone;
};

// По какому времени живёт магазин
export const TimeTab = ({ form }: { form: SettingsForm }) => (
  <form.Field name="timeZone">
    {(field) => (
      <Field label="часовой пояс" hint="по этому времени открываются и закрываются товары, у которых указаны часы">
        <Dropdown
          label={`${cityOf(field.state.value)}, сейчас ${formatZoneTime(field.state.value)}`}
          variant="block"
          textCase="none"
          invalid={field.state.meta.errors.length > 0}
        >
          {(close) => (
            <MenuOptions options={TIME_ZONES} getText={({ city }) => city} placeholder="найти город">
              {({ value, city }) => (
                <MenuItem
                  key={value}
                  checked={value === field.state.value}
                  hint={formatZoneTime(value)}
                  onClick={() => {
                    field.handleChange(value);
                    close();
                  }}
                >
                  {city}
                </MenuItem>
              )}
            </MenuOptions>
          )}
        </Dropdown>
      </Field>
    )}
  </form.Field>
);

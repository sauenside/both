import { Input } from "@/shared/ui/controls/input";
import { Field } from "@/shared/ui/form/field";
import { FieldRow } from "@/shared/ui/form/field-row";
import type { BusinessForm } from "../../model/use-business-form";
import { TextField } from "./text-field";

// Что гость спрашивает у официанта: процент за обслуживание и Wi-Fi
export const ServiceTab = ({ form }: { form: BusinessForm }) => (
  <>
    <form.Field name="serviceCharge">
      {(field) => (
        <Field
          label="обслуживание, %"
          htmlFor="business-service-charge"
          hint="покупатели увидят процент на сайте, к ценам он не прибавляется"
        >
          <Input
            id="business-service-charge"
            inputMode="numeric"
            value={field.state.value}
            placeholder="например, 10"
            invalid={field.state.meta.errors.length > 0}
            onChange={(event) => field.handleChange(event.target.value.replace(/\D/g, ""))}
          />
        </Field>
      )}
    </form.Field>

    <FieldRow>
      <TextField
        form={form}
        name="wifiName"
        label="название Wi-Fi"
        placeholder="Milady Guest"
        hint="указывайте только гостевую сеть"
      />
      <TextField form={form} name="wifiPassword" label="пароль Wi-Fi" hint="его увидят все, кто откроет сайт" />
    </FieldRow>
  </>
);

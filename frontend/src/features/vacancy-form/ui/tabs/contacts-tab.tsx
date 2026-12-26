import { Input } from "@/shared/ui/controls/input";
import { Field } from "@/shared/ui/form/field";
import type { VacancyForm } from "../../model/use-vacancy-form";

// Кому звонить или писать по вакансии
export const ContactsTab = ({ form }: { form: VacancyForm }) => (
  <>
    <form.Field name="phone">
      {(field) => (
        <Field label="телефон" htmlFor="vacancy-phone" hint="по нему позвонят или напишут в WhatsApp">
          <Input
            id="vacancy-phone"
            type="tel"
            autoComplete="off"
            value={field.state.value}
            placeholder="+7 700 000 00 00"
            invalid={field.state.meta.errors.length > 0}
            onChange={(event) => field.handleChange(event.target.value)}
          />
        </Field>
      )}
    </form.Field>

    <form.Field name="contactName">
      {(field) => (
        <Field label="кого спросить" htmlFor="vacancy-contact-name" hint="необязательно">
          <Input
            id="vacancy-contact-name"
            autoComplete="off"
            textCase="none"
            value={field.state.value}
            placeholder="Айгуль, управляющая"
            invalid={field.state.meta.errors.length > 0}
            onChange={(event) => field.handleChange(event.target.value)}
          />
        </Field>
      )}
    </form.Field>
  </>
);

import type { AnyForm } from "@/shared/lib/form";
import { Input } from "../../controls/input";
import { Field } from "../field";

type NoteFieldProps = {
  // Форма с полем note
  form: AnyForm;
  idPrefix: string;
  placeholder: string;
  hint: string;
};

// Заметка для себя: видна только в панели, отличает одинаковые названия
export const NoteField = ({ form, idPrefix, placeholder, hint }: NoteFieldProps) => (
  <form.Field name="note">
    {(field) => (
      <Field label="заметка для себя" htmlFor={`${idPrefix}-note`} hint={hint}>
        <Input
          id={`${idPrefix}-note`}
          value={field.state.value}
          placeholder={placeholder}
          invalid={field.state.meta.errors.length > 0}
          onChange={(event) => field.handleChange(event.target.value)}
        />
      </Field>
    )}
  </form.Field>
);

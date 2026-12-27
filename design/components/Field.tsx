import { Field, FieldError, FieldLabel } from '@mtsylko/ui/components/field';
import { Input } from '@mtsylko/ui/components/input';

export function Example() {
  return (
    <div className="grid grid-cols-2 gap-4 p-6">
      <Field>
        <FieldLabel htmlFor="name">Name</FieldLabel>
        <Input id="name" defaultValue="Boston fern" />
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="litres">Litres a week</FieldLabel>
        <Input
          id="litres"
          defaultValue="-2"
          aria-invalid
          aria-describedby="litres-error"
        />
        <FieldError id="litres-error">Enter a number above 0</FieldError>
      </Field>
    </div>
  );
}

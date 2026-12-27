import { Field, FieldLabel, FieldSet } from '@mtsylko/ui/components/field';
import { Input } from '@mtsylko/ui/components/input';
import { Textarea } from '@mtsylko/ui/components/textarea';
import {
  FormCard,
  FormSectionDivider,
  FormSectionLegend
} from '@mtsylko/ui/form';

export function Example() {
  return (
    <div className="p-6">
      <FormCard>
        <FieldSet>
          <FormSectionLegend>Plant</FormSectionLegend>
          <div className="grid grid-cols-2 gap-4">
            <Field>
              <FieldLabel htmlFor="n">Name</FieldLabel>
              <Input id="n" defaultValue="Boston fern" />
            </Field>
            <Field>
              <FieldLabel htmlFor="s">Species</FieldLabel>
              <Input id="s" defaultValue="Nephrolepis exaltata" />
            </Field>
          </div>
        </FieldSet>
        <FormSectionDivider />
        <FieldSet>
          <FormSectionLegend>Care</FormSectionLegend>
          <Field>
            <FieldLabel htmlFor="c">Notes</FieldLabel>
            <Textarea id="c" defaultValue="Likes shade" />
          </Field>
        </FieldSet>
      </FormCard>
    </div>
  );
}

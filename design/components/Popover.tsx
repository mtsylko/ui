import { SlidersHorizontal } from 'lucide-react';

import { Button } from '@mtsylko/ui/components/button';
import { CheckboxField } from '@mtsylko/ui/components/checkbox-field';
import { Field, FieldLabel } from '@mtsylko/ui/components/field';
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@mtsylko/ui/components/popover';
import { SelectField } from '@mtsylko/ui/form';

export function Example() {
  return (
    <div className="flex justify-center p-6">
      <Popover defaultOpen>
        <PopoverTrigger
          render={<Button variant="outline" className="gap-1.5" />}
        >
          <SlidersHorizontal className="size-3.5" aria-hidden="true" />
          Filters
        </PopoverTrigger>
        <PopoverContent className="w-72">
          <Field>
            <FieldLabel htmlFor="f-room">Room</FieldLabel>
            <SelectField
              id="f-room"
              options={['Kitchen', 'Balcony']}
              value="Kitchen"
              onChange={() => {}}
            />
          </Field>
          <CheckboxField
            id="f-dry"
            label="Dry only"
            checked
            onCheckedChange={() => {}}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}

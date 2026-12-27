import { useState } from 'react';

import { Field, FieldLabel } from '@mtsylko/ui/components/field';
import { MultiSelectField } from '@mtsylko/ui/form';

const DAYS = ['Monday', 'Wednesday', 'Friday', 'Sunday'] as const;
type Day = (typeof DAYS)[number];

export function Example() {
  const [waterOn, setWaterOn] = useState<Day[]>(['Monday', 'Friday']);
  const [feedOn, setFeedOn] = useState<Day[]>([]);

  return (
    <div className="grid grid-cols-2 gap-4 p-6">
      <Field>
        <FieldLabel htmlFor="water-on">Water on</FieldLabel>
        <MultiSelectField
          id="water-on"
          options={DAYS}
          values={waterOn}
          onChange={setWaterOn}
        />
      </Field>
      <Field>
        <FieldLabel htmlFor="feed-on">Feed on</FieldLabel>
        <MultiSelectField
          id="feed-on"
          options={DAYS}
          values={feedOn}
          onChange={setFeedOn}
          placeholder="Select days"
        />
      </Field>
    </div>
  );
}

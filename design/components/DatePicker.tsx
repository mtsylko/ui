import { useState } from 'react';

import { Calendar } from '@mtsylko/ui/components/calendar';
import { DatePicker } from '@mtsylko/ui/components/date-picker';
import { Field, FieldLabel } from '@mtsylko/ui/components/field';

export function Example() {
  const [date, setDate] = useState('2026-12-22');
  return (
    <div className="flex items-start gap-6 p-6">
      <Field className="w-60">
        <FieldLabel htmlFor="bought">Bought</FieldLabel>
        <DatePicker id="bought" value={date} onValueChange={setDate} />
      </Field>
      <div className="rounded-lg border border-border bg-popover">
        <Calendar
          mode="single"
          selected={new Date(date)}
          defaultMonth={new Date(2026, 11, 1)}
          onSelect={() => {}}
        />
      </div>
    </div>
  );
}

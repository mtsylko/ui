import { useState } from 'react';
import { ArrowLeft, Check, Pencil } from 'lucide-react';

import { Button } from '@mtsylko/ui/components/button';
import { CheckboxField } from '@mtsylko/ui/components/checkbox-field';
import { DatePicker } from '@mtsylko/ui/components/date-picker';
import { Field, FieldLabel, FieldSet } from '@mtsylko/ui/components/field';
import { Input } from '@mtsylko/ui/components/input';
import { Textarea } from '@mtsylko/ui/components/textarea';
import {
  FormCard,
  FormSectionDivider,
  FormSectionLegend,
  MultipleSelect,
  SelectField
} from '@mtsylko/ui/form';
import { FormPage } from '@mtsylko/ui/page';

import { ROOMS, type Room } from './shared/plants';
import { Shell } from './shared/Shell';

export function Example() {
  const [room, setRoom] = useState<Room>('Kitchen');
  const [date, setDate] = useState('2026-12-01');
  const [tags, setTags] = useState(['shade', 'gift']);
  const [indoor, setIndoor] = useState(true);
  return (
    <Shell active="Plants">
      <div className="min-h-0 flex-1 overflow-y-auto">
        <FormPage>
          <div className="mb-6 flex items-center gap-2">
            <Button size="icon-lg" variant="ghost" aria-label="Back to plants">
              <ArrowLeft aria-hidden="true" />
            </Button>
            <h1 className="text-2xl font-medium leading-display tracking-display">
              Boston fern
            </h1>
          </div>
          <FormCard>
            <FieldSet>
              <FormSectionLegend>Plant</FormSectionLegend>
              <div className="grid gap-4 md:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="name">Name</FieldLabel>
                  <Input id="name" defaultValue="Boston fern" />
                </Field>
                <Field>
                  <FieldLabel htmlFor="room">Room</FieldLabel>
                  <SelectField
                    id="room"
                    options={ROOMS}
                    value={room}
                    onChange={setRoom}
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="bought">Bought</FieldLabel>
                  <DatePicker
                    id="bought"
                    value={date}
                    onValueChange={setDate}
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="tags">Tags</FieldLabel>
                  <MultipleSelect id="tags" values={tags} onChange={setTags} />
                </Field>
              </div>
            </FieldSet>
            <FormSectionDivider />
            <FieldSet>
              <FormSectionLegend>Care</FormSectionLegend>
              <Field>
                <FieldLabel htmlFor="notes">Notes</FieldLabel>
                <Textarea
                  id="notes"
                  defaultValue="Likes shade. Turn the pot once a week"
                />
              </Field>
              <CheckboxField
                id="indoor"
                label="Keep indoors"
                checked={indoor}
                onCheckedChange={setIndoor}
              />
            </FieldSet>
          </FormCard>
        </FormPage>
      </div>
      <footer className="flex items-center justify-between gap-4 border-t border-border bg-background px-(--page-gutter) py-3.5">
        <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
          <Pencil className="size-3" aria-hidden="true" />
          Unsaved changes
        </span>
        <div className="flex items-center gap-2">
          <Button variant="outline">Cancel</Button>
          <Button className="gap-1.5">
            <Check className="size-3.5" aria-hidden="true" />
            Save
          </Button>
        </div>
      </footer>
    </Shell>
  );
}

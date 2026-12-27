import { useState } from 'react';

import { DatePicker } from '@mtsylko/ui/components/date-picker';
import { Field, FieldGroup, FieldLabel } from '@mtsylko/ui/components/field';
import { Input } from '@mtsylko/ui/components/input';
import {
  ClearableSelectField,
  FormCard,
  MultiSelectField,
  MultipleSelect
} from '@mtsylko/ui/form';
import { FormPage } from '@mtsylko/ui/page';

import { LIGHT, ROOMS, type Light } from './plants';

export function PlantForm() {
  const [light, setLight] = useState<Light | ''>('');
  const [rooms, setRooms] = useState<string[]>(['Hall', 'Study']);
  const [names, setNames] = useState<string[]>(['Fern']);
  const [bought, setBought] = useState('');

  return (
    <FormPage>
      <FormCard>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="name">Name</FieldLabel>
            <Input id="name" defaultValue="Boston fern" />
          </Field>
          <Field>
            <FieldLabel htmlFor="light">Light</FieldLabel>
            <ClearableSelectField
              id="light"
              options={LIGHT}
              value={light}
              onChange={setLight}
              placeholder="Choose the light"
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="rooms">Rooms</FieldLabel>
            <MultiSelectField
              id="rooms"
              options={ROOMS}
              values={rooms}
              onChange={setRooms}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="names">Other names</FieldLabel>
            <MultipleSelect id="names" values={names} onChange={setNames} />
          </Field>
          <Field>
            <FieldLabel htmlFor="bought">Bought</FieldLabel>
            <DatePicker id="bought" value={bought} onValueChange={setBought} />
          </Field>
        </FieldGroup>
      </FormCard>
    </FormPage>
  );
}

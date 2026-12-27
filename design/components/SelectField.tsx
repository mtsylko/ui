import { useState } from 'react';
import { CloudSun, Moon, Sun } from 'lucide-react';

import { Field, FieldLabel } from '@mtsylko/ui/components/field';
import { ClearableSelectField, SelectField } from '@mtsylko/ui/form';

const ROOMS = ['Kitchen', 'Balcony', 'Study'] as const;
type Room = (typeof ROOMS)[number];

const LIGHT_ICONS = { Shade: Moon, 'Half shade': CloudSun, 'Full sun': Sun };
type Light = keyof typeof LIGHT_ICONS;
const LIGHTS = Object.keys(LIGHT_ICONS) as Light[];

function LightOption({ light }: { light: Light }) {
  const Icon = LIGHT_ICONS[light];
  return (
    <>
      <Icon className="size-3.5 text-muted-foreground" aria-hidden="true" />
      {light}
    </>
  );
}

export function Example() {
  const [room, setRoom] = useState<Room>('Kitchen');
  const [light, setLight] = useState<Light | null>(null);
  const [winterRoom, setWinterRoom] = useState<Room | ''>('Study');

  return (
    <div className="grid grid-cols-3 gap-4 p-6">
      <Field>
        <FieldLabel htmlFor="room">Room</FieldLabel>
        <SelectField
          id="room"
          options={ROOMS}
          value={room}
          onChange={setRoom}
          addNew={{ label: 'Add a room', onPick: () => {} }}
        />
      </Field>
      <Field>
        <FieldLabel htmlFor="light">Light</FieldLabel>
        <SelectField
          id="light"
          options={LIGHTS}
          renderOption={(option) => <LightOption light={option} />}
          value={light}
          onChange={setLight}
          placeholder="Select light"
        />
      </Field>
      <Field>
        <FieldLabel htmlFor="winter-room">Winter room</FieldLabel>
        <ClearableSelectField
          id="winter-room"
          options={ROOMS}
          value={winterRoom}
          onChange={setWinterRoom}
          placeholder="Select room"
          clearLabel="Clear winter room"
        />
      </Field>
    </div>
  );
}

import { useState } from 'react';

import { Field, FieldLabel } from '@mtsylko/ui/components/field';
import { SelectField } from '@mtsylko/ui/form';
import { Modal } from '@mtsylko/ui/modal';

export function Example() {
  const [room, setRoom] = useState('Kitchen');
  return (
    <Modal
      open
      title="Move the plant"
      description="It stays in the list and keeps its history"
      confirmLabel="Move"
      onConfirm={() => {}}
      onCancel={() => {}}
    >
      <Field>
        <FieldLabel htmlFor="to">Room</FieldLabel>
        <SelectField
          id="to"
          options={['Kitchen', 'Balcony']}
          value={room}
          onChange={setRoom}
        />
      </Field>
    </Modal>
  );
}

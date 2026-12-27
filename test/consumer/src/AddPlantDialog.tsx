import { useState } from 'react';

import { Field, FieldError, FieldLabel } from '@mtsylko/ui/components/field';
import { Input } from '@mtsylko/ui/components/input';
import { useSending } from '@mtsylko/ui/hooks/use-sending';
import { Modal } from '@mtsylko/ui/modal';

import { addPlant, type Plant } from './plants';

export function AddPlantDialog({
  open,
  onAdded,
  onClose
}: {
  open: boolean;
  onAdded: (plant: Plant) => void;
  onClose: () => void;
}) {
  const [name, setName] = useState('');
  const adding = useSending<Plant>({
    loading: 'Adding the plant…',
    success: (plant) => ({ message: 'Plant added', description: plant.name }),
    error: 'The plant was not added'
  });

  return (
    <Modal
      open={open}
      title="Add a plant"
      description="The answer takes three seconds, and the name Fern is taken"
      confirmLabel={adding.isSending ? 'Adding…' : 'Add'}
      confirmPending={adding.isSending}
      confirmDisabled={name.trim() === ''}
      onCancel={() => {
        adding.followInMessage();
        onClose();
      }}
      onConfirm={() =>
        adding.send(addPlant(name.trim()), (plant) => {
          setName('');
          onAdded(plant);
          onClose();
        })
      }
    >
      <Field data-invalid={adding.failure !== null}>
        <FieldLabel htmlFor="new-plant">Name</FieldLabel>
        <Input
          id="new-plant"
          value={name}
          disabled={adding.isSending}
          aria-invalid={adding.failure !== null}
          onChange={(event) => {
            setName(event.target.value);
            adding.clearFailure();
          }}
        />
        <FieldError>{adding.failure}</FieldError>
      </Field>
    </Modal>
  );
}

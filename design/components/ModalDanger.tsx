import { Modal } from '@mtsylko/ui/modal';

export function Example() {
  return (
    <Modal
      open
      tone="danger"
      title="Delete Boston fern?"
      description="Its photos and history are deleted too. This cannot be undone"
      confirmLabel="Delete"
      onConfirm={() => {}}
      onCancel={() => {}}
    />
  );
}

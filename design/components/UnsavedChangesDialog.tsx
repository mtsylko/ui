import { UnsavedChangesDialog } from '@mtsylko/ui/modal';

export function Example() {
  return (
    <UnsavedChangesDialog
      open
      dirtyFieldLabels={['Name', 'Notes']}
      onKeepEditing={() => {}}
      onDiscard={() => {}}
    />
  );
}

import { Button } from '@mtsylko/ui/components/button';
import { SelectionBar } from '@mtsylko/ui/list';

export function Example() {
  return (
    <div className="relative h-32">
      <SelectionBar
        label="Actions for the selected plants"
        count="2 selected"
        isPending={false}
        onClear={() => {}}
      >
        <Button variant="outline">Move</Button>
        <Button>Water</Button>
      </SelectionBar>
    </div>
  );
}

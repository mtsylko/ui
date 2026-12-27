import {
  Ellipsis,
  Pencil,
  Plus,
  RefreshCw,
  SlidersHorizontal
} from 'lucide-react';

import { Button } from '@mtsylko/ui/components/button';

export function Example() {
  return (
    <div className="flex flex-col gap-4 p-6">
      <div className="flex flex-wrap items-center gap-2">
        <Button size="lg" className="gap-1.5">
          <Plus className="size-3.5" aria-hidden="true" />
          Add plant
        </Button>
        <Button size="lg" variant="outline">
          Cancel
        </Button>
        <Button size="lg" variant="ghost">
          Skip
        </Button>
        <Button size="lg" disabled>
          Saving
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button>Save</Button>
        <Button variant="outline" className="gap-1.5">
          <SlidersHorizontal className="size-3.5" aria-hidden="true" />
          Filters
        </Button>
        <Button variant="secondary">Move</Button>
        <Button variant="ghost">Clear</Button>
        <Button variant="destructive">Delete</Button>
        <Button variant="link">Read more</Button>
      </div>
      <div className="flex items-center gap-2">
        <Button size="icon-lg" variant="ghost" aria-label="Edit">
          <Pencil aria-hidden="true" />
        </Button>
        <Button size="icon-lg" variant="ghost" aria-label="More">
          <Ellipsis aria-hidden="true" />
        </Button>
        <Button size="icon-lg" variant="outline" aria-label="Refresh">
          <RefreshCw aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}

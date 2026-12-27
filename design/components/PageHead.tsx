import { Plus } from 'lucide-react';

import { Button } from '@mtsylko/ui/components/button';
import { PageHead } from '@mtsylko/ui/page';

export function Example() {
  return (
    <>
      <PageHead
        title="Plants"
        description="What grows at home"
        actions={
          <>
            <Button size="lg" variant="outline">
              Export
            </Button>
            <Button size="lg" className="gap-1.5">
              <Plus className="size-3.5" aria-hidden="true" />
              Add plant
            </Button>
          </>
        }
      />
    </>
  );
}

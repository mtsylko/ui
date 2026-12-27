import { Leaf, Plus, SearchX } from 'lucide-react';

import { EmptyState } from '@mtsylko/ui/page';

export function Example() {
  return (
    <div className="grid grid-cols-2 gap-4 p-6">
      <EmptyState
        framed
        icon={Leaf}
        title="No plants yet"
        hint="Add the first one to see when to water it"
        action={{ label: 'Add plant', icon: Plus, onClick: () => {} }}
      />
      <EmptyState
        framed
        icon={SearchX}
        title="Nothing found"
        hint="Try another name"
        action={{ label: 'Clear search', onClick: () => {} }}
      />
    </div>
  );
}

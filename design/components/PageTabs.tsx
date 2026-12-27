import { useState } from 'react';

import { PageTabs } from '@mtsylko/ui/page';

export function Example() {
  const [tab, setTab] = useState('all');
  return (
    <div className="pt-4">
      <PageTabs
        tabs={[
          { key: 'all', label: 'All', count: 60 },
          { key: 'dry', label: 'Dry', count: 4 },
          { key: 'resting', label: 'Resting', count: 12 }
        ]}
        value={tab}
        onChange={setTab}
      />
    </div>
  );
}

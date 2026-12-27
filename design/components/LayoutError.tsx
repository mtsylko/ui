import { PageError } from '@mtsylko/ui/page';

import { Shell } from './shared/Shell';

export function Example() {
  return (
    <Shell active="Plants">
      <PageError
        title="The plant did not load"
        hint="Check your connection and try again"
        error="Request timed out"
        retry={{ label: 'Try again', onClick: () => {} }}
        back={{ label: 'Back to plants', onClick: () => {} }}
      />
    </Shell>
  );
}

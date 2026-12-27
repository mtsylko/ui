import { PageError } from '@mtsylko/ui/page';

export function Example() {
  return (
    <PageError
      title="The plant did not load"
      hint="Check your connection and try again"
      error="Request timed out"
      retry={{ label: 'Try again', onClick: () => {} }}
      back={{ label: 'Back to plants', onClick: () => {} }}
    />
  );
}

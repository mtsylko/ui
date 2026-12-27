import { MatchingCount } from '@mtsylko/ui/list';

export function Example() {
  return (
    <div className="px-6 pb-6">
      <MatchingCount placement="footer" filteredCount={4} totalCount={60} />
    </div>
  );
}
